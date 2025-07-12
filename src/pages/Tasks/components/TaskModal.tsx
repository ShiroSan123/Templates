import React from 'react';
import dayjs from 'dayjs';
import { FullTask } from '../../../shared/types';
import { PriorityBadge } from './PriorityBadge';

interface Props {
  task: FullTask;
  userMap: Record<string, any>;
  userId: string;
  onAccept: () => void;
  onReject: () => void;
  onComplete: () => void;
  onClose: () => void;
}

export const TaskModal: React.FC<Props> = ({ task, userMap, userId, onAccept, onReject, onComplete, onClose }) => (
  <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4 z-50">
    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 space-y-6 max-h-[80vh] overflow-hidden flex flex-col">
      <header className="flex justify-between items-start">
        <h2 className="text-xl font-bold">{task.title}</h2>
        <button onClick={onClose} className="hover:text-gray-600">✕</button>
      </header>

      {/* Обернем содержимое в контейнер с прокруткой */}
      <div className="flex-grow overflow-y-auto pr-2">
        <p className="whitespace-pre-line text-gray-700 mb-4">{task.description}</p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <div className="text-gray-500">Статус</div>
            <div className="font-medium">{task.status}</div>
          </div>
          <div>
            <div className="text-gray-500">Приоритет</div>
            <PriorityBadge priority={task.priority || 'medium'} />
          </div>
          <div>
            <div className="text-gray-500">Автор</div>
            <div className="font-medium">{userMap[task.author_id]?.name}</div>
          </div>
          {task.assigned_to && (
            <div>
              <div className="text-gray-500">Исполнитель</div>
              <div className="font-medium">{userMap[task.assigned_to]?.name}</div>
            </div>
          )}
          <div>
            <div className="text-gray-500">Создано</div>
            <div className="font-medium">{task.date_received}</div>
          </div>
          <div>
            <div className="text-gray-500">Срок</div>
            <div className="font-medium">{task.due_date ? dayjs(task.due_date).format('DD.MM.YYYY') : 'Не задан'}</div>
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        {task.status === 'incoming' && !task.assigned_to && (
          <>
            <button onClick={onReject} className="px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50">Отклонить</button>
            <button onClick={onAccept} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Принять</button>
          </>
        )}
        {task.status === 'active' && task.assigned_to === userId && (
          <button onClick={onComplete} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Завершить</button>
        )}
      </div>
    </div>
  </div>
);
