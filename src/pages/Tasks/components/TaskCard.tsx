import React, { useState } from 'react';
import { PriorityBadge } from './PriorityBadge';
import { CountdownTimer } from './CountdownTimer';
import { getCompletionTime } from '../utils/date';
import { Trash2 } from 'lucide-react';
import { useAuth } from '@/shared/context/AuthContext';
import { TaskCardProps } from '../../../shared/types';
import { useAppContext } from '@/app/AppContext';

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
  const { settings } = useAppContext();
  const [isDragging, setIsDragging] = useState(false);

  const statusClasses = {
    completedLate: settings.darkMode 
      ? 'border-orange-600 bg-orange-900/30' 
      : 'border-orange-300 bg-orange-50',
    completed: settings.darkMode 
      ? 'border-green-600 bg-green-900/30' 
      : 'border-green-300 bg-green-50',
    rejected: settings.darkMode 
      ? 'border-red-600 bg-red-900/30' 
      : 'border-red-300 bg-red-50',
    incoming: settings.darkMode 
      ? 'border-purple-600 bg-purple-900/30' 
      : 'border-purple-300 bg-purple-50',
    active: settings.darkMode 
      ? 'border-blue-600 bg-blue-900/30' 
      : 'border-blue-300 bg-blue-50',
    assigned: settings.darkMode 
      ? 'border-blue-600 bg-blue-900/30' 
      : 'border-blue-300 bg-blue-50',
  };

  const modeStyles = {
    column: {
      base: 'p-3',
      shadow: settings.darkMode ? 'hover:shadow-lg' : 'hover:shadow'
    },
    grid: {
      base: 'p-4 w-64',
      shadow: settings.darkMode ? 'hover:shadow-lg' : 'hover:shadow-md'
    },
    list: {
      base: 'p-4 w-full',
      shadow: settings.darkMode ? 'hover:shadow-lg' : 'hover:shadow-md'
    }
  };

  const currentStatusClass = statusClasses[task.status] || 
    (settings.darkMode ? 'border-gray-600 hover:border-blue-500' : 'border-gray-200 hover:border-blue-300');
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
        ${settings.darkMode ? 'text-gray-100' : 'text-gray-800'}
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
        <h3 className={`flex-1 font-medium line-clamp-1 break-all ${settings.darkMode ? 'text-white' : 'text-gray-800'}`}>
          {task.title}
        </h3>
        
        <div className="flex items-center gap-2">
          <PriorityBadge priority={task.priority || 'medium'} darkMode={settings.darkMode} />
          
          {user?.role === 'cto' && (
            <button
              title="Удалить задачу"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className={`p-1 rounded hover:bg-red-100 dark:hover:bg-red-900/50 ${
                settings.darkMode ? 'text-red-400' : 'text-red-600'
              } shrink-0 transition-colors`}
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      <p className={`text-sm mt-1 line-clamp-2 break-all ${
        settings.darkMode ? 'text-gray-300' : 'text-gray-600'
      }`}>
        {task.description}
      </p>

      <div className="mt-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className={`text-xs rounded-full px-2 py-0.5 ${
            settings.darkMode 
              ? 'bg-gray-700 text-gray-200' 
              : 'bg-gray-100 text-gray-700'
          }`}>
            {authorName}
          </span>
          {assigneeName && (
            <span className={`text-xs rounded-full px-2 py-0.5 ${
              settings.darkMode 
                ? 'bg-blue-900/50 text-blue-200' 
                : 'bg-blue-100 text-blue-700'
            }`}>
              {assigneeName}
            </span>
          )}
        </div>

        {['completed', 'completedLate'].includes(task.status) ? (
          <span className={`text-sm ${
            settings.darkMode ? 'text-green-400' : 'text-green-600'
          }`}>
            {getCompletionTime(task.date_received, task.date_completed)}
          </span>
        ) : (
          <CountdownTimer dueDate={task.due_date} darkMode={settings.darkMode} />
        )}
      </div>
    </div>
  );
};