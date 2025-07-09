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
}

export const TaskFilters: React.FC<Props> = ({ filters, dispatch, currentTab, setCurrentTab }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
    <div className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        placeholder="Поиск..."
        value={filters.search}
        onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        className="flex-grow px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={filters.priority}
        onChange={e => dispatch({ type: 'SET_PRIORITY', payload: e.target.value })}
        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Все приоритеты</option>
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>
      <select
        value={filters.time}
        onChange={e => dispatch({ type: 'SET_TIME', payload: e.target.value })}
        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Все задачи</option>
        <option value="today">Сегодня</option>
        <option value="week">На этой неделе</option>
        <option value="month">В этом месяце</option>
      </select>
    </div>

    <div className="flex border-b border-gray-200 pt-2">
      {(['all', 'completed', 'rejected'] as TabKey[]).map(tab => (
        <button
          key={tab}
          onClick={() => setCurrentTab(tab)}
          className={`px-4 py-2 text-sm font-medium mr-2 ${
            currentTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'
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

