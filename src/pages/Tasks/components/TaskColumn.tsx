import React, { useState } from 'react';
import { TaskCard } from './TaskCard';
import { TaskColumnProps } from '../../../shared/types';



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
}) => {
  return (
    <div
      className={`border-2 rounded-lg p-4 transition-all duration-200 ${
        isDraggingOver ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
      }`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
    >
      <h2 className="text-lg font-semibold mb-3">{title}</h2>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <div className="text-center py-4 text-gray-500">
            {emptyMessage}
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              authorName={userMap[task.author_id]?.name ?? task.author_id}
              assigneeName={task.assigned_to ? userMap[task.assigned_to]?.name : undefined}
              onClick={() => onClick(task)}
              onDelete={() => onDelete(task.id)}
              mode="list"
              onDragStart={() => onDragStart(task.id, task.status)}
              onDragEnd={onDragEnd}
              draggable={true}
            />
          ))
        )}
      </div>
    </div>
  );
};