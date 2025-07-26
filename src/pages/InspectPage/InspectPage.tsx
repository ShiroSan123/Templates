import { useEffect, useState, ReactNode } from 'react';
import reactElementToJSXString from 'react-element-to-jsx-string';
import { FileJson, Type, Palette, ChevronDown, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { useAppContext } from '@/app/AppContext';
import { bg } from '@/data/theme';
import { accent } from '@/data/theme';
import { subtleText } from '@/data/theme';
import { accentText } from '@/data/theme';
import { cardBg } from '@/data/theme';
import { TreeView } from './TreeView';
import { pageToTree } from './Tree/PageToTree';
import { pages } from '@/data/pages';

type Tree = {
  name: string;
  components?: string[];
  children: Tree[];
};
type FontMap = Record<string, string[]>;

function buildTree(node: ReactNode): Tree {
  if (!node || typeof node !== 'object') return { name: String(node), children: [] };

  const name =
    (node as any).type?.displayName ||
    (node as any).type?.name ||
    typeof (node as any).type === 'string'
      ? (node as any).type
      : 'Unknown';

  const props = (node as any).props;
  const children = Array.isArray(props?.children)
    ? props.children.map(buildTree)
    : props?.children
    ? [buildTree(props.children)]
    : [];

  // Если есть вложенные компоненты, добавляем их в список
  if (props?.components) {
    return {
      name,
      components: props.components.map((comp) => comp.displayName || comp.name || 'Unknown'),
      children: children.flat(),
    };
  }

  return { name, children: children.flat() };
}

function collectFonts(el: Element, acc: FontMap, componentName: string) {
  const font = getComputedStyle(el).fontFamily;
  if (font && font !== 'inherit') {
    acc[font] ??= [];
    if (!acc[font].includes(componentName)) acc[font].push(componentName);
  }
  el.querySelectorAll('*').forEach((c) => collectFonts(c, acc, componentName));
}

export default function InspectPage({ root }: { root?: ReactNode }) {
  const [tree, setTree] = useState<Tree | null>(null);

  useEffect(() => {
    if (root) {
      setTree(buildTree(root));
    }
  }, [root]);
  const { settings } = useAppContext();
  const dark = settings.darkMode;
  const [tab, setTab] = useState<'tree' | 'fonts' | 'etc'>('tree');

  const bgPage = dark ? 'bg-gray-900' : 'bg-white';
  const textPage = dark ? 'text-white' : 'text-gray-900';
  const card = cardBg(dark);
  const codeBg = bg(dark);
  const codeText = accent(dark);
  const tabBtn = (active: boolean) =>
    active
      ? `${accentText(dark)} font-semibold`
      : dark
      ? subtleText(dark)
      : 'text-gray-600 hover:text-gray-900';

  useEffect(() => {
    console.log('Elements with data-inspect:', document.querySelectorAll('[data-inspect]'));
  }, []);

  const [fonts, setFonts] = useState<FontMap>({});

  useEffect(() => {
    const map: FontMap = {};
    document.querySelectorAll('[data-inspect]').forEach((rootEl) => {
      const componentName = rootEl.getAttribute('data-inspect') || 'Unknown';
      collectFonts(rootEl, map, componentName);
    });
    setFonts(map);
  }, []);

  return (
    <div className={`p-6 min-h-screen font-sans text-sm ${bgPage} ${textPage}`}>
      <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
        <FileJson size={28} /> Inspect
      </h1>

      {/* Табы */}
      <div className={`flex space-x-4 border-b mb-4 ${dark ? 'border-gray-700' : 'border-gray-300'}`}>
        {(['tree', 'fonts', 'etc'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              'capitalize pb-2 px-1 flex items-center gap-1',
              tab === t ? 'border-b-2 border-blue-600 font-semibold' : ''
            )}
            style={{ color: tabBtn(tab === t) }}
          >
            {t === 'tree' && <FileJson size={16} />}
            {t === 'fonts' && <Type size={16} />}
            {t === 'etc' && <Palette size={16} />}
            {t}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="space-y-4">
        {tab === 'tree' && (
          tree ? (
            <TreeView data={pageToTree(pages)} />
          ) : (
            <p className="text-gray-500">Для просмотра дерева передайте корневой компонент.</p>
          )
        )}

        {tab === 'fonts' && (
          <>
            <p className="text-xs text-gray-500 mb-2">
              Добавьте <code className="bg-gray-200 px-1 rounded">data-inspect="ComponentName"</code> к
              корневому элементу компонента, чтобы он попал в список.
            </p>
            <table className={`w-full rounded shadow ${card}`}>
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2 font-semibold ${textPage}">Font-family</th>
                  <th className="text-left p-2 font-semibold ${textPage}">Компонент(ы)</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(fonts).length === 0 ? (
                  <tr className="border-b">
                    <td className="p-2 text-xs ${textPage}" colSpan={2}>
                      На всех страницах используются стандартные шрифты.
                    </td>
                  </tr>
                ) : (
                  Object.entries(fonts).map(([font, comps]) => (
                    <tr key={font} className="border-b">
                      <td className="p-2 font-mono text-xs ${textPage}">{font}</td>
                      <td className="p-2 text-xs ${textPage}">{comps.join(', ')}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </>
        )}

        {tab === 'etc' && (
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Прочее</h2>
            <ul className="list-disc pl-5 text-gray-700">
              <li>Цвета — скоро</li>
              <li>Иконки — скоро</li>
              <li>Размер бандла — скоро</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function renderTree(node: Tree, level = 0): ReactNode {
  const indent = '  '.repeat(level);
  const componentsList = node.components ? `[${node.components.join(', ')}]` : '';

  const children = node.children.map((c) => renderTree(c, level + 1)).join('\n');

  return (
    <div key={node.name} className="flex items-center space-x-2 pl-4">
      <span className="pr-2">
        {level > 0 && <ChevronRight size={16} />}
      </span>
      <span className="flex-1">
        {node.name}
        {componentsList && `: ${componentsList}`}
      </span>
      {children && (
        <div className="ml-4">
          {children}
        </div>
      )}
    </div>
  );
}