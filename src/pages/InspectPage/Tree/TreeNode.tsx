import { ChevronDown, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export interface TreeNodeData {
  id: string;
  name: string;
  components?: string[];
  color?: string;
  children?: TreeNodeData[];
  subComponents?: {
    id: string;
    name: string;
    components: string[];
    children?: TreeNodeData[];
  }[];
}

const depthColors = [
  'text-teal-500',
  'text-green-500',
  'text-blue-500',
  'text-yellow-500',
  'text-purple-500',
  'text-pink-500',
  'text-red-500',
  'text-orange-500',
];

export const TreeNode: React.FC<{ node: TreeNodeData; depth?: number }> = ({ node, depth = 0 }) => {
  const [expanded, setExpanded] = useState(false);

  const hasChildren = node.children && node.children.length > 0;
  const hasSubComponents = node.subComponents && node.subComponents.length > 0;

  const componentsString = node.components ? `[${node.components.join(', ')}]` : '';
  const subComponentsString = node.subComponents?.length
    ? `[${node.subComponents.map(sub => sub.name).join(', ')}]`
    : '';

  const colorClass = depthColors[depth % depthColors.length];

  return (
    <div className={`pl-${depth * 4} py-1`}>
      <div
        className="flex items-center cursor-pointer group"
        onClick={() => (hasChildren || hasSubComponents) && setExpanded(!expanded)}
      >
        {(hasChildren || hasSubComponents) ? (
          expanded ? <ChevronDown className="w-4 h-4 mr-1" /> : <ChevronRight className="w-4 h-4 mr-1" />
        ) : (
          <span className="w-4 h-4 mr-1" />
        )}
        <span className="text-sm group-hover:underline">
					{node.name}{' '}
					{node.components?.length ? (
						<span className={colorClass}>[{node.components.join(', ')}]</span>
					) : null}{' '}
					{node.subComponents?.length ? (
						<span> [{node.subComponents.map(sub => sub.name).join(', ')}]</span>
					) : null}
				</span>
      </div>

      {expanded && (hasChildren || hasSubComponents) && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="ml-4"
        >
          {node.children?.map((child) => (
            <TreeNode key={child.id} node={child} depth={depth + 1} />
          ))}

          {node.subComponents?.map((sub) => (
            <div key={sub.id} className={`pl-${(depth + 1) * 4} py-1`}>
              <div className="flex items-center">
                <span className={`mr-1 ${depthColors[(depth + 1) % depthColors.length]}`}>
                  {sub.name} [{sub.components.join(', ')}]
                </span>
              </div>
              {(sub.children ?? []).map((child) => (
                <TreeNode key={child.id} node={child} depth={depth + 2} />
              ))}
            </div>
          ))}
        </motion.div>
      )}
    </div>
  );
};
