import React, { useState } from 'react';
import { PriorityBadge } from './PriorityBadge';
import { CountdownTimer } from './CountdownTimer';
import { getCompletionTime } from '../utils/date';
import { Trash2 } from 'lucide-react';
import { useAuth } from '@/shared/context/AuthContext';
import { TaskCardProps } from '../../../shared/types';
import { useAppContext } from '@/app/AppContext';
import clsx from 'clsx';
import CompactDescription from './CompactDescriptions';
import { cardBg, text, subtleText } from '@/data/theme';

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

	const dark = useAppContext().settings.darkMode;

	const cardClasses = clsx(
		'p-4 rounded-lg shadow border-l-4',
		cardBg(dark),
	);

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
        ${clsx(
					'border-2',
					isDragging && 'border-blue-500',
					isDragging && 'bg-blue-50'
				)}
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
					onDragStart?.(e);          // ✅ передаём event
				}
			}}
			onDragEnd={(e) => {
				setIsDragging(false);
				onDragEnd?.(e);             // ✅ передаём event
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

      <div className={`mt-1"> ${
        settings.darkMode ? 'text-gray-300' : 'text-gray-600'
      }`}>
        <CompactDescription raw={task.description} />
      </div>

      <div className="mt-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className={subtleText(dark)}>
            {authorName}
          </span>
          {assigneeName && (
            <span className={subtleText(dark)}>
              {assigneeName}
            </span>
          )}
        </div>

        {['completed', 'completedLate'].includes(task.status) ? (
          <span className={subtleText(dark)}>
            {getCompletionTime(task.date_received, task.date_completed)}
          </span>
        ) : (
          <CountdownTimer
						dueDate={task.due_date ?? undefined}
						darkMode={settings.darkMode}
					/>
        )}
      </div>
    </div>
  );
};