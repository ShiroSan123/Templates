import React from 'react';
import { useTasks } from '../../../shared/context/TasksContext';
import { FullTask } from '../../../shared/types';
import { formatRuDate } from '../utils/date';
import { Priority } from './PriorityBadge';

interface Props {
  onClose: () => void;
  onCreated: () => Promise<void>;
  user: { id: string };
  users: Record<string, { id: string; name: string }>;
}

export const TaskCreatorModal: React.FC<Props> = ({ onClose, onCreated, user, users }) => {
  const { createTask } = useTasks();

  const [taskDraft, setTaskDraft] = React.useState<Omit<FullTask, 'id'>>({
    title: '',
    description: '',
    due_date: '',
    date_received: formatRuDate(new Date()),
    author_id: user.id,
    status: 'incoming',
    priority: 'medium',
    is_personal: false,
    assigned_to: '',
  });

  const handleCreate = async () => {
    const data: Omit<FullTask, 'id'> = {
      ...taskDraft,
      status: taskDraft.is_personal ? 'active' : 'incoming',
      assigned_to: taskDraft.is_personal ? user.id : taskDraft.assigned_to,
    };

    await createTask(data);
    await onCreated();
    onClose();
  };

  const isDisabled = !taskDraft.title || (!taskDraft.is_personal && !taskDraft.assigned_to);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 space-y-6">
        <header className="flex justify-between items-start">
          <h2 className="text-xl font-bold">Новая задача</h2>
          <button onClick={onClose} className="hover:text-gray-600">✕</button>
        </header>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Название"
            value={taskDraft.title}
            onChange={e => setTaskDraft(prev => ({ ...prev, title: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />

          <textarea
            placeholder="Описание"
            value={taskDraft.description}
            onChange={e => setTaskDraft(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />

          {/* Тип задачи */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="taskType"
                checked={!taskDraft.is_personal}
                onChange={() => setTaskDraft(prev => ({ ...prev, is_personal: false }))}
              />
              Личная
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="taskType"
                checked={taskDraft.is_personal}
                onChange={() => setTaskDraft(prev => ({ ...prev, is_personal: true }))}
              />
              Общая
            </label>
          </div>

          {!taskDraft.is_personal && (
            <select
              value={taskDraft.assigned_to}
              onChange={e => setTaskDraft(prev => ({ ...prev, assigned_to: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            >
              <option value="">Выберите исполнителя</option>
              {Object.values(users)
                .filter(u => u.id !== user.id)
                .map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
            </select>
          )}

          {/* Приоритет */}
          <select
            value={taskDraft.priority}
            onChange={e => setTaskDraft(prev => ({ ...prev, priority: e.target.value as Priority }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>

          {/* Срок */}
          <input
            type="date"
            value={taskDraft.due_date}
            onChange={e => setTaskDraft(prev => ({ ...prev, due_date: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <footer className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md">Отмена</button>
          <button
            disabled={isDisabled}
            onClick={handleCreate}
            className={`px-4 py-2 rounded-md text-white ${isDisabled ? 'bg-blue-300' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            Создать
          </button>
        </footer>
      </div>
    </div>
  );
};