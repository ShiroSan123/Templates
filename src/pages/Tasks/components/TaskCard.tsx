import React from 'react';
import { FullTask } from '../../../shared/types';
import { PriorityBadge } from './PriorityBadge';
import { CountdownTimer } from './CountdownTimer';
import { getCompletionTime } from '../utils/date';

interface Props {
  task: FullTask;
  authorName: string;
  assigneeName?: string;
  onClick: () => void;
  mode: 'list' | 'column';
}

export const TaskCard: React.FC<Props> = ({ task, authorName, assigneeName, onClick, mode }) => {
  const statusCls =
    task.status === 'completedLate'
      ? 'border-orange-300 bg-orange-50'
      : task.status === 'completed'
      ? 'border-green-300 bg-green-50'
      : task.status === 'rejected'
      ? 'border-red-300 bg-red-50'
      : 'border-gray-200 hover:border-blue-300';

  const baseCls = mode === 'column' ? 'p-3 border rounded-lg' : 'p-4 border rounded-lg';

  return (
    <div onClick={onClick} className={`${baseCls} ${statusCls} hover:shadow-sm cursor-pointer`}>
      <div className="flex justify-between items-start">
        <h3 className="font-medium text-gray-800 line-clamp-1">{task.title}</h3>
        <PriorityBadge priority={task.priority || 'medium'} />
      </div>

      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>

      <div className="mt-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-gray-100 rounded-full px-2 py-0.5 text-gray-700">{authorName}</span>
          {assigneeName && (
            <span className="text-xs bg-blue-100 rounded-full px-2 py-0.5 text-blue-700">{assigneeName}</span>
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