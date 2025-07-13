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
  darkMode: boolean;
}

export const TaskModal: React.FC<Props> = ({
  task,
  userMap,
  userId,
  onAccept,
  onReject,
  onComplete,
  onClose,
  darkMode,
}) => (
  <div className={`fixed inset-0 flex items-center justify-center ${darkMode ? 'bg-black/40' : 'bg-black/30'} backdrop-blur-sm p-4 z-50`}>
    <div className={`rounded-xl shadow-xl max-w-md w-full p-6 space-y-6 max-h-[80vh] overflow-hidden flex flex-col ${
      darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'
    }`}>
      <header className="flex justify-between items-start">
        <h2 className="text-xl font-bold">{task.title}</h2>
        <button
          type="button"
          onClick={onClose}
          className={`hover:${darkMode ? 'text-gray-300' : 'text-gray-600'}`}
        >
          ✕
        </button>
      </header>

      <div className="flex-grow overflow-y-auto pr-2">
        <p className={`whitespace-pre-line mb-4 ${
          darkMode ? 'text-gray-300' : 'text-gray-700'
        }`}>
          {task.description}
        </p>

        <div className="grid grid-cols-2 gap-4 text-sm">
          {/* ... остальные поля ... */}
        </div>
      </div>

      <div className="flex justify-end space-x-3">
        {task.status === 'incoming' && !task.assigned_to && (
          <>
            <button
              type="button"
              onClick={onReject}
              className={`px-4 py-2 border rounded-md ${
                darkMode 
                  ? 'border-red-400 text-red-400 hover:bg-gray-700' 
                  : 'border-red-500 text-red-500 hover:bg-red-50'
              }`}
            >
              Отклонить
            </button>
            <button
              type="button"
              onClick={onAccept}
              className={`px-4 py-2 rounded-md ${
                darkMode 
                  ? 'bg-blue-500 hover:bg-blue-600 text-white' 
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              Принять
            </button>
          </>
        )}
        {task.status === 'active' && task.assigned_to === userId && (
          <button
            type="button"
            onClick={onComplete}
            className={`px-4 py-2 rounded-md ${
              darkMode 
                ? 'bg-green-500 hover:bg-green-600 text-white' 
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            Завершить
          </button>
        )}
      </div>
    </div>
  </div>
);