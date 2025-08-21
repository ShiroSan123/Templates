import { Listbox, Transition, Portal } from '@headlessui/react';
import { Priority } from './PriorityBadge';
import { TimeFilter } from '../utils/taskFilter';
import { TabKey } from '..';
import React, { useEffect, useMemo, useRef, useState } from 'react';

type UserOption = { id: string; name: string };

interface FiltersState {
  search: string;
  priority: Priority | 'all';
  time: TimeFilter;
  assignee: 'all' | string;
  author: 'all' | string;
  onlyMine: boolean;
}

type FiltersAction =
  | { type: 'SET_SEARCH';    payload: string }
  | { type: 'SET_PRIORITY';  payload: Priority | 'all' }
  | { type: 'SET_TIME';      payload: TimeFilter }
  | { type: 'SET_ASSIGNEE';  payload: 'all' | string }
  | { type: 'SET_AUTHOR';    payload: 'all' | string }
  | { type: 'SET_ONLY_MINE'; payload: boolean }
  | { type: 'RESET' };

interface Props {
  filters: FiltersState;
  dispatch: React.Dispatch<FiltersAction>;
  currentTab: TabKey;
  setCurrentTab: React.Dispatch<React.SetStateAction<TabKey>>;
  darkMode: boolean;

  assignees?: UserOption[];
  authors?: UserOption[];
  currentUserId?: string;
}

/* ---------- Общий кастомный дропдаун ---------- */
type Option = { value: string; label: string; disabled?: boolean };

export const SelectMenu: React.FC<{
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  darkMode: boolean;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
  title?: string;
  'aria-label'?: string;
}> = ({ value, onChange, options, darkMode, className = '', placeholder, disabled, title, ...rest }) => {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState<{ top: number; left: number; width: number; itemH: number }>({
    top: 0, left: 0, width: 0, itemH: 0,
  });

  // вычисляем позицию и ширину кнопки
  const updatePosition = () => {
    const el = buttonRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos({ top: r.bottom + 6, left: r.left, width: r.width, itemH: r.height });
  };

  // пересчитываем при открытии/скролле/resize
  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onScroll = () => updatePosition();
    const onResize = () => updatePosition();
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  // выбранная опция
  const selected = useMemo(() => options.find(o => o.value === value) ?? null, [options, value]);

  return (
    <Listbox value={value} onChange={(v: string) => onChange(v)} disabled={disabled} {...rest}>
      {({ open: isOpen }) => {
        // headlessui сообщает текущее состояние
        if (open !== isOpen) setOpen(isOpen);

        return (
          <div className={['relative inline-block h-9', className].join(' ')} title={title}>
            {/* Кнопка */}
            <Listbox.Button
              ref={buttonRef}
              className={[
                'h-9 w-full min-w-[12rem] px-3 pr-9 rounded-lg border text-sm text-left',
                'outline-none focus:ring-2 focus:ring-blue-500/60',
                disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer',
                darkMode ? 'bg-gray-700/70 border-gray-600 text-gray-100' : 'bg-white border-gray-300 text-gray-800',
              ].join(' ')}
            >
              <span className={selected ? '' : (darkMode ? 'text-gray-400' : 'text-gray-500')}>
                {selected ? selected.label : (placeholder ?? 'Выберите…')}
              </span>
              <svg
                aria-hidden="true"
                className={`pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.17l3.71-2.94a.75.75 0 111.06 1.06l-4.24 3.36a.75.75 0 01-.94 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
              </svg>
            </Listbox.Button>

            {/* Меню — в портал, фиксированное позиционирование */}
            <Portal>
              <Transition
                show={open}
                enter="transition ease-out duration-120"
                enterFrom="opacity-0 translate-y-1 scale-[0.98]"
                enterTo="opacity-100 translate-y-0 scale-100"
                leave="transition ease-in duration-90"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Listbox.Options
                  static
                  style={{
                    position: 'fixed',
                    top: pos.top,
                    left: pos.left,
                    width: pos.width,
                  }}
                  className={[
                    'z-[1000] max-h-64 overflow-auto rounded-lg border shadow-xl',
                    darkMode ? 'bg-gray-800/95 border-gray-700 text-gray-100' : 'bg-white/95 border-gray-200 text-gray-800',
                    'focus:outline-none backdrop-blur supports-[backdrop-filter]:backdrop-blur',
                  ].join(' ')}
                >
                  {options.map((opt) => (
                    <Listbox.Option
                      key={opt.value}
                      value={opt.value}
                      disabled={opt.disabled}
                      className={({ active, disabled }) => [
                        'px-3 py-2 text-sm select-none',
                        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
                        active ? (darkMode ? 'bg-gray-700' : 'bg-gray-100') : '',
                      ].join(' ')}
                    >
                      {({ selected }) => (
                        <div className="flex items-center gap-2">
                          {selected ? (
                            <svg className="h-4 w-4 text-blue-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                          ) : (
                            <span className="h-4 w-4" />
                          )}
                          <span className={selected ? 'font-medium' : ''}>{opt.label}</span>
                        </div>
                      )}
                    </Listbox.Option>
                  ))}
                </Listbox.Options>
              </Transition>
            </Portal>
          </div>
        );
      }}
    </Listbox>
  );
};

/* ---------- Основной компонент ---------- */
export const TaskFilters: React.FC<Props> = ({
  filters,
  dispatch,
  currentTab,
  setCurrentTab,
  darkMode,
  assignees = [],
  authors = [],
}) => {
  const tabs: TabKey[] = ['all', 'completed', 'rejected'];

  const panel = `w-full rounded-xl border shadow-sm backdrop-blur px-3 py-2 ${
    darkMode ? 'bg-gray-800/60 border-gray-700' : 'bg-white/70 border-gray-200'
  }`;

  const inputBase = `h-9 px-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-blue-500/60`;
  const inputColors = darkMode
    ? 'bg-gray-700/70 border-gray-600 text-gray-100 placeholder-gray-400'
    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500';

  const resetBtn = `h-9 px-3 border rounded-lg text-sm transition ${
    darkMode
      ? 'bg-gray-700/70 hover:bg-gray-700 text-gray-200 border-gray-600'
      : 'bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300'
  }`;

  /* Опции для меню */
  const priorityOptions: Option[] = [
    { value: 'all',     label: 'Все приоритеты' },
    { value: 'low',     label: 'Низкий' },
    { value: 'medium',  label: 'Средний' },
    { value: 'heroic',  label: 'Героический' },
    { value: 'celestial', label: 'Небесный' },
  ];

  const timeOptions: Option[] = [
    { value: 'all',   label: 'Все задачи' },
    { value: 'today', label: 'Сегодня' },
    { value: 'week',  label: 'На этой неделе' },
    { value: 'month', label: 'В этом месяце' },
  ];

  const assigneeOptions: Option[] = [
    { value: 'all', label: 'Все исполнители', disabled: assignees.length === 0 },
    ...assignees.map(u => ({ value: u.id, label: u.name })),
  ];

  const authorOptions: Option[] = [
    { value: 'all', label: 'Все авторы', disabled: authors.length === 0 },
    ...authors.map(u => ({ value: u.id, label: u.name })),
  ];

  return (
    <div className="space-y-3">
      {/* Панель фильтров */}
      <div className={panel}>
        <div className="flex flex-wrap items-center gap-2">
          {/* Поиск с иконкой */}
          <div className="relative">
            <input
              type="text"
              placeholder="Название, описание…"
              value={filters.search}
              onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
              className={`${inputBase} ${inputColors} pl-9 w-56 md:w-72`}
              aria-label="Поиск по задачам"
            />
            <svg
              aria-hidden="true"
              className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 ${
                darkMode ? 'text-gray-300' : 'text-gray-500'
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </div>

          {/* Сброс */}
          <button
            onClick={() => dispatch({ type: 'RESET' })}
            className={resetBtn}
            title="Сбросить все фильтры"
          >
            Сброс
          </button>

          {/* Приоритет */}
          <SelectMenu
            value={String(filters.priority)}
            onChange={(v) => dispatch({ type: 'SET_PRIORITY', payload: v as Priority | 'all' })}
            options={priorityOptions}
            darkMode={darkMode}
            placeholder="Все приоритеты"
            aria-label="Фильтр по приоритету"
          />

          {/* Период */}
          <SelectMenu
            value={String(filters.time)}
            onChange={(v) => dispatch({ type: 'SET_TIME', payload: v as TimeFilter })}
            options={timeOptions}
            darkMode={darkMode}
            placeholder="Все задачи"
            aria-label="Фильтр по периоду"
          />

          {/* Исполнитель */}
          <SelectMenu
            value={String(filters.assignee)}
            onChange={(v) => dispatch({ type: 'SET_ASSIGNEE', payload: v as 'all' | string })}
            options={assigneeOptions}
            darkMode={darkMode}
            disabled={assignees.length === 0}
            placeholder="Все исполнители"
            aria-label="Фильтр по исполнителю"
          />

          {/* Автор */}
          <SelectMenu
            value={String(filters.author)}
            onChange={(v) => dispatch({ type: 'SET_AUTHOR', payload: v as 'all' | string })}
            options={authorOptions}
            darkMode={darkMode}
            disabled={authors.length === 0}
            placeholder="Все авторы"
            aria-label="Фильтр по автору"
          />
        </div>
      </div>

      {/* Табы */}
      <div
        className={`rounded-lg border p-1 flex w-full max-w-md ${
          darkMode ? 'border-gray-700 bg-gray-900/60' : 'border-gray-200 bg-white/70'
        }`}
      >
        {(['all','completed','rejected'] as TabKey[]).map((tab) => {
          const active = currentTab === tab;
          return (
            <button
              key={tab}
              onClick={() => setCurrentTab(tab)}
              className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : darkMode
                  ? 'text-gray-300 hover:bg-gray-800'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
              aria-pressed={active}
            >
              {tab === 'all' && 'Все'}
              {tab === 'completed' && 'Выполнено'}
              {tab === 'rejected' && 'Отклонено'}
            </button>
          );
        })}
      </div>
    </div>
  );
};
