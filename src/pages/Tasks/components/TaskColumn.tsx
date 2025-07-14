import React from 'react';
import { TaskCard } from './TaskCard';
import { TaskColumnProps } from '../../../shared/types';
import clsx from 'clsx';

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
  darkMode = false,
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

  const columnClasses = clsx(
    'rounded-lg p-4 transition-colors duration-200 border',
    {
      'border-blue-500 bg-blue-50': isDraggingOver && !darkMode,
      'border-blue-500 bg-blue-900/30': isDraggingOver && darkMode,
      'border-gray-200': !isDraggingOver && !darkMode,
      'border-gray-700': !isDraggingOver && darkMode,
    }
  );

  return (
    <div
      className={columnClasses}
      onDrop={handleDropInternal}
      onDragOver={handleDragOverInternal}
      onDragLeave={handleDragLeaveInternal}
    >
      <h2 className={clsx(
        "text-lg font-semibold mb-3",
        darkMode ? "text-white" : "text-gray-900"
      )}>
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