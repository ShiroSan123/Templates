import React from 'react';
import { useTasks } from '../../../shared/context/TasksContext';
import { FullTask } from '../../../shared/types';
import { RichDescription, ChecklistItem, Comment } from '../../../shared/types/rich';

interface Props {
  onClose: () => void;
  onCreated: () => Promise<void>;
  user: { id: string };
  users: Record<string, { id: string; name: string }>;
  darkMode: boolean;
}

export const TaskCreatorModal: React.FC<Props> = ({ 
  onClose, 
  onCreated, 
  user, 
  users, 
  darkMode 
}) => {
  const { createTask } = useTasks();

  const [taskDraft, setTaskDraft] = React.useState<Omit<FullTask, 'id'>>({
    title: '',
    description: '',
    due_date: '',
    date_received: new Date().toISOString(),
    author_id: user.id,
    status: 'incoming',
    priority: 'medium',
    is_personal: false,
    assigned_to: null,
  });

  const [checklistItems, setChecklistItems] = React.useState<string[]>(['']);
  const [activeTab, setActiveTab] = React.useState<'checklist' | 'description'>('checklist');

  const handleAddChecklistItem = () => {
    setChecklistItems([...checklistItems, '']);
  };

  const handleChecklistItemChange = (index: number, value: string) => {
    const updatedItems = [...checklistItems];
    updatedItems[index] = value;
    setChecklistItems(updatedItems);
  };

  const handleRemoveChecklistItem = (index: number) => {
    if (checklistItems.length > 1) {
      setChecklistItems(checklistItems.filter((_, i) => i !== index));
    }
  };

	const [rich, setRich] = React.useState<RichDescription>({
		description: '',
		checklist: [{ text: '', completed: false }],
		comments: [],
	});

  const handleCreate = async () => {
		const rich: RichDescription = {
			description: activeTab === 'description' ? taskDraft.description.trim() : '',
			checklist:
				activeTab === 'checklist'
					? checklistItems
							.filter(t => t.trim())
							.map(t => ({ text: t.trim(), completed: false }))
					: [],
			comments: [],
		};

		// 1. Prepare payload
		const payload: Omit<FullTask, 'id'> = {
			...taskDraft,
			description: JSON.stringify(rich),
			// 2. Fix dates
			due_date: taskDraft.due_date ? taskDraft.due_date : null,
			// 3. Ensure assigned_to is null when not personal
			assigned_to: taskDraft.is_personal ? taskDraft.assigned_to : null,
		};

		await createTask(payload);
		await onCreated();
		onClose();
	};

  const isDisabled = !taskDraft.title || (taskDraft.is_personal && !taskDraft.assigned_to);

  return (
    <div className={`fixed inset-0 flex items-center justify-center ${
      darkMode ? 'bg-black/30' : 'bg-black/30'
    } backdrop-blur-sm p-4 z-50`}>
      <div className={`rounded-xl shadow-xl max-w-md w-full p-6 space-y-6 ${
        darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'
      }`}>
        <header className="flex justify-between items-start">
          <h2 className="text-xl font-bold">Новая задача</h2>
          <button onClick={onClose} className="hover:text-gray-600 dark:hover:text-gray-300">
            ✕
          </button>
        </header>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Название"
            value={taskDraft.title}
            onChange={e => setTaskDraft({ ...taskDraft, title: e.target.value })}
            className={`w-full px-3 py-2 border rounded-md ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
            }`}
          />

          <div className="flex border-b">
            <button
              className={`px-4 py-2 ${
                activeTab === 'checklist' ? 'border-b-2 border-blue-500' : ''
              }`}
              onClick={() => setActiveTab('checklist')}
            >
              Чек-лист
            </button>
            <button
              className={`px-4 py-2 ${
                activeTab === 'description' ? 'border-b-2 border-blue-500' : ''
              }`}
              onClick={() => setActiveTab('description')}
            >
              Описание
            </button>
          </div>

          {activeTab === 'checklist' ? (
            <div className="space-y-2">
              {checklistItems.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <span>{index + 1}.</span>
                  <input
                    type="text"
                    placeholder={`Пункт ${index + 1}`}
                    value={item}
                    onChange={(e) => handleChecklistItemChange(index, e.target.value)}
                    className={`flex-1 px-3 py-2 border rounded-md ${
                      darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
                    }`}
                  />
                  <button
                    onClick={() => handleRemoveChecklistItem(index)}
                    className={`p-1 rounded-full ${
                      darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-200 text-gray-600'
                    }`}
                  >
                    ✕
                  </button>
                </div>
              ))}
              <button
                onClick={handleAddChecklistItem}
                className={`mt-2 px-3 py-1 text-sm rounded-md ${
                  darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'
                }`}
              >
                + Добавить пункт
              </button>
            </div>
          ) : (
            <textarea
              placeholder="Описание задачи"
              value={taskDraft.description}
              onChange={e => setTaskDraft({ ...taskDraft, description: e.target.value })}
              rows={3}
              className={`w-full px-3 py-2 border rounded-md ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
              }`}
            />
          )}

          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={taskDraft.is_personal}
                onChange={() => setTaskDraft({ ...taskDraft, is_personal: true })}
                className={darkMode ? 'accent-blue-500' : ''}
              />
              Личная
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                checked={!taskDraft.is_personal}
                onChange={() => setTaskDraft({ ...taskDraft, is_personal: false })}
                className={darkMode ? 'accent-blue-500' : ''}
              />
              Общая
            </label>
          </div>

          {taskDraft.is_personal && (
            <select
              value={taskDraft.assigned_to || ''}
              onChange={e => setTaskDraft({ ...taskDraft, assigned_to: e.target.value })}
              className={`w-full px-3 py-2 border rounded-md ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
              }`}
            >
              <option value="">Выберите исполнителя</option>
              {Object.values(users)
                .filter(u => u.id !== user.id)
                .map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
            </select>
          )}

          <select
            value={taskDraft.priority}
            onChange={e => setTaskDraft({ ...taskDraft, priority: e.target.value as FullTask['priority'] })}
            className={`w-full px-3 py-2 border rounded-md ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
            }`}
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
            <option value="heroic">Героический</option>
            <option value="celestial">Небесный</option>
          </select>

          <input
            type="date"
            value={taskDraft.due_date ?? ''}
            onChange={e => setTaskDraft({ ...taskDraft, due_date: e.target.value })}
            className={`w-full px-3 py-2 border rounded-md ${
              darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'
            }`}
          />
        </div>

        <footer className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className={`px-4 py-2 border rounded-md ${
              darkMode ? 'border-gray-600 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-50'
            }`}
          >
            Отмена
          </button>
          <button
            onClick={handleCreate}
            disabled={isDisabled}
            className={`px-4 py-2 rounded-md text-white ${
              isDisabled
                ? darkMode ? 'bg-blue-900' : 'bg-blue-300'
                : darkMode ? 'bg-blue-600 hover:bg-blue-700' : 'bg-blue-500 hover:bg-blue-600'
            }`}
          >
            Создать
          </button>
        </footer>
      </div>
    </div>
  );
};