import React from 'react';
import { Priority } from './PriorityBadge';
import { TimeFilter } from '../utils/taskFilter';
import { TabKey } from '..';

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

export const TaskFilters: React.FC<Props> = ({
  filters,
  dispatch,
  currentTab,
  setCurrentTab,
  darkMode,
  assignees = [],
  authors = [],
  currentUserId,
}) => {
  const tabs: TabKey[] = ['all', 'completed', 'rejected'];

  // ——— общие классы под «нижний» дизайн ———
  const panel = `w-full rounded-xl border shadow-sm backdrop-blur px-3 py-2 ${
    darkMode ? 'bg-gray-800/60 border-gray-700' : 'bg-white/70 border-gray-200'
  }`;

  const ctl = `h-9 px-3 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-blue-500/60 ${
    darkMode
      ? 'bg-gray-700/70 border-gray-600 text-gray-100 placeholder-gray-400'
      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
  }`;

  const resetBtn = `h-9 px-3 border rounded-lg text-sm ${
    darkMode ? 'bg-gray-700/70 hover:bg-gray-700 text-gray-200 border-gray-600'
             : 'bg-gray-100 hover:bg-gray-200 text-gray-800 border-gray-300'
  }`;

  return (
    <div className="space-y-3">
      {/* Панель фильтров в стиле нижней карточки */}
      <div className={panel}>
        <div className="flex flex-wrap items-center gap-2">
          {/* Поиск */}
          <input
            type="text"
            placeholder="Название, описание…"
            value={filters.search}
            onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
            className={`${ctl} w-56 md:w-72`}
          />

					{/* Сброс справа */}
          <div className="">
            <button
              onClick={() => dispatch({ type: 'RESET' })}
              className={resetBtn}
              title="Сбросить все фильтры"
            >
              Сброс
            </button>
          </div>

          {/* Приоритет */}
          <select
            value={filters.priority}
            onChange={(e) =>
              dispatch({ type: 'SET_PRIORITY', payload: e.target.value as Priority | 'all' })
            }
            className={`${ctl} pr-8`}
          >
            <option value="all">Все приоритеты</option>
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
						<option value="heroic">Героический</option>
            <option value="celestial">Небесный</option>
          </select>

          {/* Период */}
          <select
            value={filters.time}
            onChange={(e) => dispatch({ type: 'SET_TIME', payload: e.target.value as TimeFilter })}
            className={`${ctl} pr-8`}
          >
            <option value="all">Все задачи</option>
            <option value="today">Сегодня</option>
            <option value="week">На этой неделе</option>
            <option value="month">В этом месяце</option>
          </select>

          {/* Исполнитель */}
          <select
            value={filters.assignee}
            onChange={(e) => dispatch({ type: 'SET_ASSIGNEE', payload: e.target.value })}
            className={`${ctl} pr-8`}
            disabled={assignees.length === 0}
            title="Исполнитель"
          >
            <option value="all">Все исполнители</option>
            {assignees.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>

          {/* Автор */}
          <select
            value={filters.author}
            onChange={(e) => dispatch({ type: 'SET_AUTHOR', payload: e.target.value })}
            className={`${ctl} pr-8`}
            disabled={authors.length === 0}
            title="Автор"
          >
            <option value="all">Все авторы</option>
            {authors.map((u) => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>

          {/* Только мои */}
          {/* <button
            type="button"
            onClick={() => {
              const next = !filters.onlyMine;
              dispatch({ type: 'SET_ONLY_MINE', payload: next });
              if (next && currentUserId) dispatch({ type: 'SET_ASSIGNEE', payload: currentUserId });
              if (!next) dispatch({ type: 'SET_ASSIGNEE', payload: 'all' });
            }}
            className={`${ctl} flex items-center gap-2`}
            aria-pressed={filters.onlyMine}
            title="Показывать только мои задачи"
          >
            <span className={`inline-block h-4 w-4 rounded-full ${filters.onlyMine ? 'bg-blue-500' : 'bg-gray-400/70'}`} />
            Только мои
          </button> */}
        </div>
      </div>

      {/* Табы (та же капсула, что и внизу) */}
      <div
        className={`rounded-lg border p-1 flex w-full max-w-md ${
          darkMode ? 'border-gray-700 bg-gray-900/60' : 'border-gray-200 bg-white/70'
        }`}
      >
        {tabs.map((tab) => {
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
