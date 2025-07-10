//-------------------------------------------------------------------------
// TaskColumn & TaskCard (v2) – условная кнопка удаления для CTO
//-------------------------------------------------------------------------
import React from 'react';
import { FullTask } from '../../../shared/types';
import { PriorityBadge } from './PriorityBadge';
import { CountdownTimer } from './CountdownTimer';
import { getCompletionTime } from '../utils/date';
import { Trash2 } from 'lucide-react';
import { useAuth } from '@/shared/context/AuthContext';

/** --------------------------------------------------------------------
 * TaskCard
 * --------------------------------------------------------------------- */
interface TaskCardProps {
  task: FullTask;
  authorName: string;
  assigneeName?: string;
  onClick: () => void;
  onDelete: () => void;
  mode: 'list' | 'column';
}

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  authorName,
  assigneeName,
  onClick,
  onDelete,
  mode,
}) => {
  const { user } = useAuth(); // ← получаем текущего пользователя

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
      {/* ---------------------------------------------------------------- */}
      {/* Заголовок + важность + (опционально) кнопка удаления            */}
      {/* ---------------------------------------------------------------- */}
      <div className="flex justify-between items-start gap-2">
        <h3 className="flex-1 font-medium text-gray-800 line-clamp-1 break-all">{task.title}</h3>
        <PriorityBadge priority={task.priority || 'medium'} />
        {/* Delete – только для пользователей с ролью cto */}
        {user?.role === 'cto' && (
          <button
            title="Удалить задачу"
            onClick={e => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 rounded hover:bg-red-100 text-red-600 shrink-0"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* ---------------------------------------------------------------- */}
      {/* Описание                                                         */}
      {/* ---------------------------------------------------------------- */}
      <p className="text-sm text-gray-600 mt-1 line-clamp-2 break-all">{task.description}</p>

      {/* ---------------------------------------------------------------- */}
      {/* Footer: автор / исполнитель / таймер                             */}
      {/* ---------------------------------------------------------------- */}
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

/** --------------------------------------------------------------------
 * TaskColumn – без изменений, кроме проброса onDelete
 * --------------------------------------------------------------------- */
interface TaskColumnProps {
  title: string;
  tasks: FullTask[];
  userMap: Record<string, any>;
  onClick: (t: FullTask) => void;
  onDelete: (id: string) => void;
}

export const TaskColumn: React.FC<TaskColumnProps> = ({ title, tasks, userMap, onClick, onDelete }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4">
    <h2 className="text-lg font-semibold mb-4">{title}</h2>

    {tasks.length === 0 && <p className="text-gray-500 text-center py-4">Нет задач</p>}

    <div className="space-y-3">
      {tasks.map(t => (
        <TaskCard
          key={t.id}
          task={t}
          authorName={userMap[t.author_id]?.name ?? t.author_id}
          assigneeName={t.assigned_to ? userMap[t.assigned_to]?.name : undefined}
          onClick={() => onClick(t)}
          onDelete={() => onDelete(t.id)}
          mode="column"
        />
      ))}
    </div>
  </div>
);