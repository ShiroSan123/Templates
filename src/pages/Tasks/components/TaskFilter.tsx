import React from 'react';
import { Priority } from './PriorityBadge';
import { TimeFilter } from '../utils/taskFilter';
import { TabKey } from '..';

type UserOption = { id: string; name: string };

interface FiltersState {
  search: string;
  priority: Priority | 'all';
  time: TimeFilter;
  assignee: 'all' | string;  // новый
  author: 'all' | string;    // новый
  onlyMine: boolean;         // новый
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

  /** Список людей для выпадающих списков */
  assignees?: UserOption[]; // исполнители, опционально
  authors?: UserOption[];   // авторы, опционально

  /** id текущего пользователя — для чекбокса «Только мои» */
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

  const wrap = (cls: string) =>
    `px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
      darkMode ? `bg-gray-700 border-gray-600 text-white ${cls}` : `border-gray-300 ${cls}`
    }`;

  return (
    <div
      className={`border rounded-lg p-4 space-y-4 ${
        darkMode
          ? 'bg-gray-800 border-gray-700 text-white'
          : 'bg-white border-gray-200 text-gray-900'
      }`}
    >
      {/* Первая линия: поиск, приоритет, время */}
      <div className="flex flex-col gap-3 sm:grid sm:grid-cols-4">
        <input
          type="text"
          placeholder="Поиск…"
          value={filters.search}
          onChange={(e) => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
          className={wrap('placeholder-gray-400')}
        />

        <select
          value={filters.priority}
          onChange={(e) =>
            dispatch({ type: 'SET_PRIORITY', payload: e.target.value as Priority | 'all' })
          }
          className={wrap('')}
        >
          <option value="all">Все приоритеты</option>
          <option value="low">Низкий</option>
          <option value="medium">Средний</option>
          <option value="high">Высокий</option>
        </select>

        <select
          value={filters.time}
          onChange={(e) => dispatch({ type: 'SET_TIME', payload: e.target.value as TimeFilter })}
          className={wrap('')}
        >
          <option value="all">Все задачи</option>
          <option value="today">Сегодня</option>
          <option value="week">На этой неделе</option>
          <option value="month">В этом месяце</option>
        </select>

        {/* Быстрый сброс */}
        <button
          onClick={() => dispatch({ type: 'RESET' })}
          className={wrap(darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-100')}
        >
          Сбросить фильтры
        </button>
      </div>

      {/* Вторая линия: люди */}
      <div className="flex flex-col gap-3 sm:grid sm:grid-cols-3">
        <select
          value={filters.assignee}
          onChange={(e) => dispatch({ type: 'SET_ASSIGNEE', payload: e.target.value })}
          className={wrap('')}
          title="Исполнитель"
          disabled={assignees.length === 0}
        >
          <option value="all">Все исполнители</option>
          {assignees.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>

        <select
          value={filters.author}
          onChange={(e) => dispatch({ type: 'SET_AUTHOR', payload: e.target.value })}
          className={wrap('')}
          title="Автор"
          disabled={authors.length === 0}
        >
          <option value="all">Все авторы</option>
          {authors.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>

        <label
          className={`inline-flex items-center gap-2 px-3 py-2 rounded-md border cursor-pointer ${
            darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'
          }`}
          title="Показать только мои задачи"
        >
          <input
            type="checkbox"
            className="h-4 w-4"
            checked={filters.onlyMine}
            onChange={(e) => {
              const checked = e.target.checked;
              dispatch({ type: 'SET_ONLY_MINE', payload: checked });
              // при включении проставим исполнителя = текущему пользователю (если есть)
              if (checked && currentUserId) {
                dispatch({ type: 'SET_ASSIGNEE', payload: currentUserId });
              }
              // при выключении вернём «все»
              if (!checked) {
                dispatch({ type: 'SET_ASSIGNEE', payload: 'all' });
              }
            }}
          />
          <span>Только мои</span>
        </label>
      </div>

      {/* Табы по статусам */}
      <div className={`flex border-b pt-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setCurrentTab(tab)}
            className={`px-4 py-2 text-sm font-medium mr-2 ${
              currentTab === tab
                ? 'text-blue-500 border-b-2 border-blue-500'
                : darkMode
                ? 'text-gray-400 hover:text-gray-300'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            {tab === 'all' && 'Все'}
            {tab === 'completed' && 'Выполнено'}
            {tab === 'rejected' && 'Отклонено'}
          </button>
        ))}
      </div>
    </div>
  );
};