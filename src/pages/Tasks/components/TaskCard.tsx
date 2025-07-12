import React, { useState } from 'react';
import { PriorityBadge } from './PriorityBadge';
import { CountdownTimer } from './CountdownTimer';
import { getCompletionTime } from '../utils/date';
import { Trash2 } from 'lucide-react';
import { useAuth } from '@/shared/context/AuthContext';
import { TaskCardProps } from '../../../shared/types';

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  authorName,
  assigneeName,
  onClick,
  onDelete,
  mode = 'list',
  onDragStart = () => {},
  onDragEnd = () => {},
  draggable = true,
  className = '',
}) => {
  const { user } = useAuth();
  const [isDragging, setIsDragging] = useState(false);

  const statusClasses = {
    completedLate: 'border-orange-300 bg-orange-50',
    completed: 'border-green-300 bg-green-50',
    rejected: 'border-red-300 bg-red-50',
    incoming: 'border-purple-300 bg-purple-50',
    active: 'border-blue-300 bg-blue-50',
    assigned: 'border-blue-300 bg-blue-50',
  };

  const modeStyles = {
    column: {
      base: 'p-3',
      shadow: 'hover:shadow'
    },
    grid: {
      base: 'p-4 w-64',
      shadow: 'hover:shadow-md'
    },
    list: {
      base: 'p-4 w-full',
      shadow: 'hover:shadow-md'
    }
  };

  const currentStatusClass = statusClasses[task.status] || 'border-gray-200 hover:border-blue-300';
  const currentModeStyle = modeStyles[mode] || modeStyles.list;

  return (
    <div
      onClick={onClick}
      className={`
        ${currentModeStyle.base}
        ${currentModeStyle.shadow}
        border rounded-lg transition-all duration-200
        ${isDragging ? 'opacity-60 scale-95 shadow-lg' : 'opacity-100'}
        ${currentStatusClass}
        cursor-pointer
        ${className}
      `}
      draggable={draggable}
      onDragStart={(e) => {
        if (draggable) {
          setIsDragging(true);
          e.dataTransfer.effectAllowed = 'move';
          onDragStart();
        }
      }}
      onDragEnd={() => {
        setIsDragging(false);
        onDragEnd();
      }}
      onDragOver={(e) => e.preventDefault()}
    >
      <div className="flex justify-between items-start gap-2">
        <h3 className="flex-1 font-medium text-gray-800 line-clamp-1 break-all">
          {task.title}
        </h3>
        
        <div className="flex items-center gap-2">
          <PriorityBadge priority={task.priority || 'medium'} />
          
          {user?.role === 'cto' && (
            <button
              title="Удалить задачу"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="p-1 rounded hover:bg-red-100 text-red-600 shrink-0 transition-colors"
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      <p className="text-sm text-gray-600 mt-1 line-clamp-2 break-all">
        {task.description}
      </p>

      <div className="mt-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-gray-100 rounded-full px-2 py-0.5 text-gray-700">
            {authorName}
          </span>
          {assigneeName && (
            <span className="text-xs bg-blue-100 rounded-full px-2 py-0.5 text-blue-700">
              {assigneeName}
            </span>
          )}
        </div>

        {['completed', 'completedLate'].includes(task.status) ? (
          <span className="text-sm text-green-600">
            {getCompletionTime(task.date_received, task.date_completed)}
          </span>
        ) : (
          <CountdownTimer dueDate={task.due_date} />
        )}
      </div>
    </div>
  );
};