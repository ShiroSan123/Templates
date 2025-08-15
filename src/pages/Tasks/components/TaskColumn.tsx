import React, { useCallback, useMemo, useState } from 'react';
import clsx from 'clsx';

import { TaskCard } from './TaskCard';
import { TaskColumnProps } from '../../../shared/types';
import type { TaskStatus } from '../../../shared/types';
import { useAppContext } from '@/app/AppContext';
import { cardBg, text } from '@/data/theme';

type ColumnFilterProps = {
  enableFilters?: boolean;
  filterMode?: 'assignee' | 'author' | 'both';
  showPriorityFilter?: boolean;
  showSearch?: boolean;
};

type Props = TaskColumnProps & ColumnFilterProps;

const MemoTaskCard = React.memo(TaskCard);

function TaskColumnBase(props: Props) {
  const {
    title,
    tasks,
    userMap,
    onClick,
    onDelete,
    onDragStart,
    onDragEnd,
    onDrop,
    onDragOver,
    onDragLeave,
    status,
    isDraggingOver,
    emptyMessage = 'Нет задач',
    darkMode,
    /* new */
    enableFilters = false,
    filterMode = 'assignee',
    showPriorityFilter = true,
    showSearch = true,
  } = props;

  const { settings } = useAppContext();
  const dark = darkMode ?? settings.darkMode;

  /* -------------------- local filters state -------------------- */
  const [selectedAssignee, setSelectedAssignee] = useState<string>('all');
  const [selectedAuthor, setSelectedAuthor] = useState<string>('all');
  const [selectedPriority, setSelectedPriority] = useState<'all' | 'low' | 'medium' | 'high'>('all');
  const [q, setQ] = useState('');

  const resetFilters = () => {
    setSelectedAssignee('all');
    setSelectedAuthor('all');
    setSelectedPriority('all');
    setQ('');
  };

  /* ---------------------------- handlers ---------------------------- */
  const handleDragOverInternal = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); e.stopPropagation();
    onDragOver?.(e);
  }, [onDragOver]);

  const handleDropInternal = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); e.stopPropagation();
    onDrop?.(e);
  }, [onDrop]);

  const handleDragLeaveInternal = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); e.stopPropagation();
    onDragLeave?.(e);
  }, [onDragLeave]);

  const getOnCardClick = useCallback((taskId: string) => () => {
    const task = tasks.find(t => t.id === taskId);
    if (task) onClick?.(task);
  }, [tasks, onClick]);

  const getOnCardDelete = useCallback((taskId: string) => async () => {
    try { await onDelete?.(taskId); } catch (err) { console.error('Failed to delete task:', err); }
  }, [onDelete]);

  const getOnDragStartItem = useCallback(
    (taskId: string, taskStatus: TaskStatus) =>
      (e: React.DragEvent<HTMLDivElement>) => {
        e.dataTransfer.setData('taskId', taskId);
        e.dataTransfer.setData('fromStatus', taskStatus);
        e.dataTransfer.effectAllowed = 'move';
        onDragStart?.(e, taskId, taskStatus);
      },
    [onDragStart]
  );

  const onDragEndItem = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault(); onDragEnd?.(e);
  }, [onDragEnd]);

  /* ---------------------------- classes ---------------------------- */
  const columnClasses = useMemo(() => clsx(
    `w-full rounded-xl border shadow-sm backdrop-blur px-3 py-2 ${
    darkMode ? 'bg-gray-800/60 border-gray-700' : 'bg-white/70 border-gray-200'
  }`,
    cardBg(dark),
    isDraggingOver && (dark ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50')
  ), [dark, isDraggingOver]);

  const titleClass = useMemo(() => clsx('text-lg font-semibold', text(dark)), [dark]);

  const filterCard = useMemo(() => clsx(
    'w-full rounded-xl border shadow-sm px-3 py-2',
    dark ? 'bg-gray-800/60 border-gray-700' : 'bg-white/70 border-gray-200'
  ), [dark]);

  const ctl = useMemo(() => clsx(
    'h-9 px-3 rounded-lg border text-sm outline-none',
    'focus:ring-2 focus:ring-blue-500/60',
    dark
      ? 'bg-gray-700/70 border-gray-600 text-gray-100 placeholder-gray-400'
      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
  ), [dark]);

  const resetBtn = useMemo(() => clsx(
    'h-9 px-3 rounded-lg text-sm',
    dark ? 'bg-gray-700/70 hover:bg-gray-700 text-gray-200'
         : 'bg-gray-100 hover:bg-gray-200 text-gray-800'
  ), [dark]);

  /* ---------------------------- options lists ---------------------------- */
  const assigneeOptions = useMemo(() => {
    const ids = Array.from(new Set(tasks.map(t => t.assigned_to).filter(Boolean))) as string[];
    return ids.map(id => ({ id, name: userMap[id]?.name ?? id }));
  }, [tasks, userMap]);

  const authorOptions = useMemo(() => {
    const ids = Array.from(new Set(tasks.map(t => t.author_id).filter(Boolean))) as string[];
    return ids.map(id => ({ id, name: userMap[id]?.name ?? id }));
  }, [tasks, userMap]);

  /* ---------------------------- apply filters ---------------------------- */
  const visibleTasks = useMemo(() => {
    const query = q.trim().toLowerCase();

    return tasks.filter(t => {
      if (filterMode === 'assignee' || filterMode === 'both') {
        if (selectedAssignee !== 'all' && t.assigned_to !== selectedAssignee) return false;
      }
      if (filterMode === 'author' || filterMode === 'both') {
        if (selectedAuthor !== 'all' && t.author_id !== selectedAuthor) return false;
      }
      if (showPriorityFilter && selectedPriority !== 'all' && t.priority !== selectedPriority) return false;
      if (showSearch && query) {
        const title = (t.title ?? '').toLowerCase();
        const desc  = (t.description ?? '').toLowerCase();
        if (!title.includes(query) && !desc.includes(query)) return false;
      }
      return true;
    });
  }, [tasks, filterMode, selectedAssignee, selectedAuthor, selectedPriority, showPriorityFilter, showSearch, q]);

  /* ---------------------------- render list ---------------------------- */
  const list = useMemo(() => {
    if (!visibleTasks.length) {
      return (
        <div className={clsx('text-center py-4', dark ? 'text-gray-400' : 'text-gray-500')}>
          {emptyMessage}
        </div>
      );
    }

    return visibleTasks.map(task => (
      <div
        key={task.id}
        draggable
        onDragStart={getOnDragStartItem(task.id, task.status as TaskStatus)}
        onDragEnd={onDragEndItem}
        className="cursor-grab active:cursor-grabbing transition-transform duration-100"
        data-task-id={task.id}
      >
        <MemoTaskCard
          task={task}
          authorName={userMap[task.author_id]?.name ?? task.author_id}
          assigneeName={task.assigned_to ? userMap[task.assigned_to]?.name : undefined}
          onClick={getOnCardClick(task.id)}
          onDelete={getOnCardDelete(task.id)}
          mode="list"
          darkMode={dark}
        />
      </div>
    ));
  }, [visibleTasks, userMap, dark, emptyMessage, getOnDragStartItem, onDragEndItem, getOnCardClick, getOnCardDelete]);

  /* ---------------------------- render ---------------------------- */
  return (
    <div
      className={columnClasses}
      onDrop={handleDropInternal}
      onDragOver={handleDragOverInternal}
      onDragLeave={handleDragLeaveInternal}
      data-status={status}
    >
      {/* заголовок */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className={titleClass}>{title}</h2>
      </div>

      {/* фильтры — стеклянная панель, единая высота контролов */}
      {enableFilters && (
        <div className={clsx(filterCard, 'mb-3')}>
          <div className="flex flex-wrap items-center gap-2">
            {(filterMode === 'assignee' || filterMode === 'both') && (
              <select
                value={selectedAssignee}
                onChange={(e) => setSelectedAssignee(e.target.value)}
                className={ctl}
                title="Исполнитель"
              >
                <option value="all">Все исполнители</option>
                {assigneeOptions.map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            )}

            {showPriorityFilter && (
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value as any)}
                className={ctl}
                title="Приоритет"
              >
                <option value="all">Все приоритеты</option>
                <option value="low">Низкий</option>
                <option value="medium">Средний</option>
                <option value="high">Высокий</option>
              </select>
            )}

            {showSearch && (
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Поиск…"
                className={clsx(ctl, 'placeholder-gray-400')}
                style={{ width: 180 }}
              />
            )}

            <button onClick={resetFilters} className={resetBtn} title="Сбросить фильтры">
              Сброс
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">{list}</div>
    </div>
  );
}

export const TaskColumn = React.memo(TaskColumnBase);
TaskColumn.displayName = 'TaskColumn';
