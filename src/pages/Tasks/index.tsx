import React, { useState, useEffect } from 'react';
// Types
import { Task } from '../../shared/types';
import { TaskStatus } from '../../shared/types';
import { FullTask } from '../../shared/types';
import { User } from '../../shared/types';

const TasksPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<{
    task: FullTask;
    index: number;
  } | null>(null);

  // Поиск и фильтрация
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [timeFilter, setTimeFilter] = useState<string>('all');

  // Админская панель
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
  const [newTask, setNewTask] = useState<Omit<FullTask, 'id' | 'status' | 'dateReceived'>>({
    title: '',
    description: '',
    dueDate: '',
    author: '',
  });

  // Исходные данные пользователей
  const initialUsers: User[] = [
    { id: 'user1', name: 'Алексей Петров', role: 'Frontend Team Lead' },
    { id: 'user2', name: 'Артём', role: 'Lead Developer' },
    { id: 'user3', name: 'Константин', role: 'Стажёр' },
    { id: 'user4', name: 'Лариса', role: 'User Experience Lead' },
  ];

  // Исходные задачи
  const initialTasks: Record<TaskStatus, FullTask[]> = {
    active: [
      {
        id: '1',
        title: 'Обновить дизайн формы входа',
        description: 'Сделать адаптивную верстку под мобильные устройства.',
        dueDate: '2025-04-10',
        dateReceived: '4.07.2025',
        author: 'Алексей Петров (Frontend Team Lead)',
        status: 'active',
      },
    ],
    completed: [
      {
        id: '2',
        title: 'Установить ESLint и Prettier',
        description: 'Настроить linting-инструменты для всего проекта.',
        dueDate: '2025-03-25',
        dateReceived: '20.03.2025',
        author: 'Артём (Lead Developer)',
        status: 'completed',
      },
    ],
    rejected: [
      {
        id: '3',
        title: 'Переписать приложение на Vue.js',
        description: 'Предложено полностью переписать фронтенд на Vue.',
        dateReceived: '18.03.2025',
        author: 'Константин (Стажёр)',
        status: 'rejected',
      },
    ],
    incoming: [
      {
        id: '4',
        title: 'Добавить темный режим',
        description: 'Поддержка dark mode через CSS variables и toggle-переключатель.',
        dateReceived: '28.03.2025',
        author: 'Лариса (User Experience Lead)',
        status: 'incoming',
      },
    ],
  };

  // Состояние задач
  const [tasks, setTasks] = useState<Record<TaskStatus, FullTask[]>>(initialTasks);

  // Текущая вкладка
  const [currentTab, setCurrentTab] = useState<TaskStatus>('active');

  // Функция: Завершить задачу
  const completeTask = () => {
    if (!selectedTask) return;
    const { task, index } = selectedTask;
    const newTasks = { ...tasks };
    newTasks[task.status] = [...newTasks[task.status]];
    newTasks[task.status].splice(index, 1);
    const completedTask = { ...task, status: 'completed' as const };
    newTasks.completed = [...newTasks.completed, completedTask];
    setTasks(newTasks);
    closeModal();
  };

  // Автоматическое перемещение просроченных задач
  useEffect(() => {
    const now = new Date();
    const newTasks = { ...tasks };

    newTasks.active = tasks.active.filter((task) => {
      try {
        if (!task.dueDate) return true; // если дедлайна нет — оставляем
        const deadline = new Date(task.dueDate);
        if (deadline.getTime() <= now.getTime()) {
          newTasks.rejected.push({ ...task, status: 'rejected' });
          return false;
        }
        return true;
      } catch {
        return true;
      }
    });

    setTasks(newTasks);
  }, []);

  // Периодическая проверка (раз в минуту)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const newTasks = { ...tasks };

      newTasks.active = tasks.active.filter((task) => {
        try {
          if (!task.dueDate) return true;
          const deadline = new Date(task.dueDate);
          if (deadline.getTime() <= now.getTime()) {
            newTasks.rejected.push({ ...task, status: 'rejected' });
            return false;
          }
          return true;
        } catch {
          return true;
        }
      });

      setTasks(newTasks);
    }, 60000); // раз в минуту

    return () => clearInterval(interval);
  }, [tasks]);

  // Открытие модального окна
  const openModal = (task: FullTask, index: number) => {
    setSelectedTask({ task, index });
    setIsModalOpen(true);
  };

  // Закрытие модального окна
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTask(null);
  };

  // Принять задачу
  const acceptTask = () => {
    if (!selectedTask) return;
    const { task, index } = selectedTask;
    const newTasks = { ...tasks };
    newTasks[task.status] = [...newTasks[task.status]]; // Создаем копию массива
    newTasks[task.status].splice(index, 1);
    // Устанавливаем текущую дату при принятии
    const now = new Date();
    const formattedDate = `${now.getDate()}.${now.getMonth() + 1}.${now.getFullYear()}`;
    const acceptedTask = {
      ...task,
      status: 'active' as const,
      dateReceived: formattedDate,
    };
    newTasks.active = [...newTasks.active, acceptedTask];
    setTasks(newTasks);
    closeModal();
  };

  // Отклонить задачу
  const rejectTask = () => {
    if (!selectedTask) return;
    const { task, index } = selectedTask;
    const newTasks = { ...tasks };
    newTasks[task.status] = [...newTasks[task.status]];
    newTasks[task.status].splice(index, 1);
    newTasks.rejected = [...newTasks.rejected, task];
    setTasks(newTasks);
    closeModal();
  };

  // Компонент таймера
  const CountdownTimer: React.FC<{ dueDate: string }> = ({ dueDate }) => {
    const [countdown, setCountdown] = useState<string>('');
    useEffect(() => {
      const calculateCountdown = () => {
        try {
          if (!dueDate) {
            setCountdown('Без даты');
            return;
          }
          const deadline = new Date(dueDate);
          const now = new Date();
          const diff = deadline.getTime() - now.getTime();
          if (diff <= 0) {
            setCountdown('Дедлайн прошёл');
            return;
          }
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          const minutes = Math.floor((diff / (1000 * 60)) % 60);
          setCountdown(`${days}д ${hours}ч ${minutes}м`);
        } catch (error) {
          console.error('Ошибка расчёта:', error);
          setCountdown('Ошибка');
        }
      };
      calculateCountdown();
      const timer = setInterval(calculateCountdown, 60000); // раз в минуту
      return () => clearInterval(timer);
    }, [dueDate]);
    return <span className="text-red-500">⏳ До дедлайна: {countdown}</span>;
  };

  // Фильтрация задач
  const filteredTasks = tasks[currentTab].filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  // Создание новой задачи
  const createTask = () => {
    const selectedUser = initialUsers.find(u => u.id === newTask.author);
    if (!selectedUser) return;
    const newTaskData: FullTask = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      dueDate: newTask.dueDate || undefined,
      dateReceived: `${new Date().getDate()}.${new Date().getMonth() + 1}.${new Date().getFullYear()}`,
      author: `${selectedUser.name} (${selectedUser.role})`,
      status: 'incoming',
    };
    setTasks(prev => ({
      ...prev,
      incoming: [...prev.incoming, newTaskData],
    }));
    // Сброс формы
    setNewTask({
      title: '',
      description: '',
      dueDate: '',
      author: '',
    });
    setIsAdminPanelOpen(false);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      {/* Админская панель */}
      <div className="mb-8">
        <button
          onClick={() => setIsAdminPanelOpen(!isAdminPanelOpen)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
        >
          👤 Открыть админ-панель
        </button>
      </div>

      {/* Форма создания задачи */}
      {isAdminPanelOpen && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-8 border border-indigo-100">
          <h3 className="text-lg font-semibold mb-4">Создать новую задачу</h3>
          <div className="space-y-4">
            <select
              value={newTask.author}
              onChange={(e) =>
                setNewTask((prev) => ({ ...prev, author: e.target.value }))
              }
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              <option value="">Выберите пользователя</option>
              {initialUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name} ({user.role})
                </option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Название задачи"
              value={newTask.title}
              onChange={(e) =>
                setNewTask((prev) => ({ ...prev, title: e.target.value }))
              }
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <textarea
              placeholder="Описание задачи"
              value={newTask.description}
              onChange={(e) =>
                setNewTask((prev) => ({ ...prev, description: e.target.value }))
              }
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
              rows={3}
            />
            <input
              type="date"
              value={newTask.dueDate}
              onChange={(e) =>
                setNewTask((prev) => ({ ...prev, dueDate: e.target.value }))
              }
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
            />
            <button
              onClick={createTask}
              disabled={!newTask.author || !newTask.title}
              className={`px-4 py-2 rounded-md ${
                !newTask.author || !newTask.title
                  ? 'bg-gray-300 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white'
              }`}
            >
              Создать задачу
            </button>
          </div>
        </div>
      )}

      {/* Поиск и фильтрация */}
      <div className="flex flex-wrap gap-4 mb-6 items-center justify-between">
        <input
          type="text"
          placeholder="Поиск по задачам..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="px-4 py-2 border rounded-md w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <select
          value={timeFilter}
          onChange={(e) => setTimeFilter(e.target.value)}
          className="px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300"
        >
          <option value="all">Все задачи</option>
          <option value="less5">Меньше 5 часов</option>
          <option value="5to10">От 5 до 10 часов</option>
          <option value="more10">Больше 10 часов</option>
        </select>
      </div>

      {/* Навигация по вкладкам */}
      <div className="flex border-b mb-6 pb-1 rounded-t-lg overflow-x-auto">
        {(['active', 'completed', 'rejected', 'incoming'] as TaskStatus[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setCurrentTab(tab)}
            className={`px-5 py-2 font-semibold capitalize transition-all duration-300 ${
              currentTab === tab
                ? 'text-indigo-700 border-b-2 border-indigo-600'
                : 'text-gray-600 hover:text-indigo-600'
            }`}
          >
            {tab === 'active' && 'Активные'}
            {tab === 'completed' && 'Выполненные'}
            {tab === 'rejected' && 'Отклонённые'}
            {tab === 'incoming' && 'Входящие'}
          </button>
        ))}
      </div>

      {/* Список задач */}
      <div className="space-y-4">
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task, index) => {
            const isCompletedOrIncoming = ['completed', 'incoming'].includes(task.status);
            return (
              <div
                key={`${task.id}-${index}`}
                onClick={() => openModal(task, index)}
                className="bg-white p-5 rounded-lg shadow-md cursor-pointer hover:shadow-xl transition-shadow border-l-4 border-indigo-500"
              >
                <div className="text-xs text-gray-500 flex justify-between items-center">
                  <span>{task.author.split('(')[0]}</span>
                  <span>• {task.dateReceived}</span>
                </div>
                <h3 className="font-bold mt-1 text-lg">{task.title}</h3>
                <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
                <div className="mt-2 text-xs text-gray-400 flex justify-between">
                  {task.dueDate ? (
                    <CountdownTimer dueDate={task.dueDate} />
                  ) : (
                    <span>Без даты</span>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-gray-500 italic text-center py-8">Нет задач.</p>
        )}
      </div>

      {/* Модальное окно */}
      {isModalOpen && selectedTask && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 relative transform transition-all animate-scaleIn">
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-2xl font-bold"
            >
              &times;
            </button>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">{selectedTask.task.title}</h2>
            <p className="mb-6 text-gray-700">{selectedTask.task.description}</p>
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
              <div>
                <strong>📅 Дата:</strong> {selectedTask.task.dateReceived}
              </div>
              <div>
                <strong>📌 Статус:</strong>{' '}
                <span
                  className={`capitalize px-2 py-1 rounded text-xs font-medium ${
                    selectedTask.task.status === 'active'
                      ? 'bg-yellow-100 text-yellow-800'
                      : selectedTask.task.status === 'completed'
                      ? 'bg-green-100 text-green-800'
                      : selectedTask.task.status === 'rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {selectedTask.task.status === 'active' && 'Активная'}
                  {selectedTask.task.status === 'completed' && 'Выполненная'}
                  {selectedTask.task.status === 'rejected' && 'Отклонённая'}
                  {selectedTask.task.status === 'incoming' && 'Входящая'}
                </span>
              </div>
              <div>
                <strong>👤 Автор:</strong> {selectedTask.task.author}
              </div>
              {selectedTask.task.dueDate && (
                <div className="col-span-2">
                  <CountdownTimer dueDate={selectedTask.task.dueDate} />
                </div>
              )}
            </div>

            {selectedTask.task.status === 'incoming' && (
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={rejectTask}
                  className="px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition"
                >
                  ❌ Отклонить
                </button>
                <button
                  onClick={acceptTask}
                  className="px-4 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 transition"
                >
                  ✅ Принять
                </button>
              </div>
            )}

            {selectedTask.task.status === 'active' && (
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={completeTask}
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition"
                >
                  ✔️ Завершить
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Анимации */}
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes scaleIn {
            from { transform: scale(0.95); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out forwards;
          }
          .animate-scaleIn {
            animation: scaleIn 0.3s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

export default TasksPage;