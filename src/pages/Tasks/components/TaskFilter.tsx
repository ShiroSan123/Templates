import React from 'react';
import { Priority } from './PriorityBadge';
import { TimeFilter } from '../utils/taskFilter';
import { TabKey } from '..';

interface FiltersState {
  search: string;
  priority: Priority | 'all';
  time: TimeFilter;
}
interface FiltersAction {
  type: 'SET_SEARCH' | 'SET_PRIORITY' | 'SET_TIME' | 'RESET';
  payload?: string;
}
interface Props {
  filters: FiltersState;
  dispatch: React.Dispatch<FiltersAction>;
  currentTab: TabKey;
  setCurrentTab: React.Dispatch<React.SetStateAction<TabKey>>;
  darkMode: boolean;
}

export const TaskFilters: React.FC<Props> = ({ 
  filters, 
  dispatch, 
  currentTab, 
  setCurrentTab,
  darkMode 
}) => (
  <div className={`border rounded-lg p-4 space-y-4 ${
    darkMode 
      ? 'bg-gray-800 border-gray-700 text-white' 
      : 'bg-white border-gray-200 text-gray-900'
  }`}>
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        placeholder="Поиск..."
        value={filters.search}
        onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        className={`flex-grow px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
          darkMode 
            ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' 
            : 'border-gray-300'
        }`}
      />
      <select
        value={filters.priority}
        onChange={e => dispatch({ type: 'SET_PRIORITY', payload: e.target.value })}
        className={`px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
          darkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'border-gray-300'
        }`}
      >
        <option value="all">Все приоритеты</option>
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>
      <select
        value={filters.time}
        onChange={e => dispatch({ type: 'SET_TIME', payload: e.target.value })}
        className={`px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 ${
          darkMode 
            ? 'bg-gray-700 border-gray-600 text-white' 
            : 'border-gray-300'
        }`}
      >
        <option value="all">Все задачи</option>
        <option value="today">Сегодня</option>
        <option value="week">На этой неделе</option>
        <option value="month">В этом месяце</option>
      </select>
    </div>

    <div className={`flex border-b pt-2 ${
      darkMode ? 'border-gray-700' : 'border-gray-200'
    }`}>
      {(['all', 'completed', 'rejected'] as TabKey[]).map(tab => (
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