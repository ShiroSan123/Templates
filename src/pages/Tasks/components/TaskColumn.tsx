import React from 'react';
import { TaskCard } from './TaskCard';
import { TaskColumnProps } from '../../../shared/types';
import clsx from 'clsx';
import { bg } from '@/data/theme';
import { useAppContext } from '@/app/AppContext';
import { cardBg, text, subtle } from '@/data/theme';

export const TaskColumn: React.FC<TaskColumnProps> = ({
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
  emptyMessage = "Нет задач",
  darkMode = true,
}) => {
  const handleDragOverInternal = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onDragOver?.(e);
  };

  const handleDropInternal = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onDrop?.(e);
  };

  const handleDragLeaveInternal = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onDragLeave?.(e);
  };

	const dark = useAppContext().settings.darkMode;

  const columnClasses = clsx(
		'rounded-lg p-4 transition-colors duration-200 border',
		cardBg(dark),
		isDraggingOver && (dark ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50')
	);

  return (
    <div
      className={columnClasses}
      onDrop={handleDropInternal}
      onDragOver={handleDragOverInternal}
      onDragLeave={handleDragLeaveInternal}
    >
      
			<h2 className={clsx(`text-xl mb-2`, text(dark))}>
        {title}
      </h2>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className={clsx(
            "text-center py-4",
            darkMode ? "text-gray-400" : "text-gray-500"
          )}>
            {emptyMessage}
          </div>
        ) : (
          tasks.map(task => (
            <div
              key={task.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.setData('taskId', task.id);
                e.dataTransfer.setData('fromStatus', task.status);
                e.dataTransfer.effectAllowed = 'move';
                onDragStart?.(e, task.id, task.status);
              }}
              onDragEnd={(e) => {
                e.preventDefault();
                onDragEnd?.(e);
              }}
              className="cursor-grab active:cursor-grabbing transition-transform duration-100"
              data-task-id={task.id}
            >
              <TaskCard
                task={task}
                authorName={userMap[task.author_id]?.name ?? task.author_id}
                assigneeName={task.assigned_to ? userMap[task.assigned_to]?.name : undefined}
                onClick={() => onClick?.(task)}
                onDelete={async () => {
                  try {
                    await onDelete?.(task.id);
                  } catch (error) {
                    console.error("Failed to delete task:", error);
                  }
                }}
                mode="list"
                darkMode={darkMode}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
};