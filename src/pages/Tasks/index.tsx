import React, { useState, useEffect } from 'react';

// Types
type TaskStatus = 'incoming' | 'active' | 'completed' | 'rejected' | 'completedLate';

interface User {
  id: string;
  name: string;
  role: string;
  avatar?: string;
}

interface FullTask {
  id: string;
  title: string;
  description: string;
  dueDate?: string;
  dateReceived: string;
  dateCompleted?: string;
  author: string;
  status: TaskStatus;
  priority?: 'low' | 'medium' | 'high';
  isPersonal?: boolean;
}

const TasksPage: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<{
    task: FullTask;
    index: number;
    isPersonal?: boolean;
  } | null>(null);

  // Фильтры
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [timeFilter, setTimeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Админская панель
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
  const [newTask, setNewTask] = useState<Omit<FullTask, 'id' | 'status' | 'dateReceived'>>({
    title: '',
    description: '',
    dueDate: '',
    author: '',
    priority: 'medium',
    isPersonal: false,
  });

  // Исходные данные пользователей
  const initialUsers: User[] = [
    { id: 'user1', name: 'Алексей Петров', role: 'Frontend Team Lead', avatar: '👨‍💻' },
    { id: 'user2', name: 'Артём', role: 'Lead Developer', avatar: '🧑‍💻' },
    { id: 'user3', name: 'Константин', role: 'Стажёр', avatar: '👨‍🎓' },
    { id: 'user4', name: 'Лариса', role: 'User Experience Lead', avatar: '👩‍🎨' },
  ];

  // Исходные задачи
  const initialTasks: FullTask[] = [
    {
      id: '1',
      title: 'Обновить дизайн формы входа',
      description: 'Сделать адаптивную верстку под мобильные устройства.',
      dueDate: '2025-04-10',
      dateReceived: '4.07.2025',
      author: 'user1',
      status: 'incoming',
      priority: 'high',
    },
    {
      id: '2',
      title: 'Интеграция с API платежей',
      description: 'Реализовать взаимодействие с новым платежным шлюзом.',
      dueDate: '2025-04-12',
      dateReceived: '2.07.2025',
      author: 'user2',
      status: 'incoming',
      priority: 'medium',
    },
    {
      id: '3',
      title: 'Установить ESLint и Prettier',
      description: 'Настроить linting-инструменты для всего проекта.',
      dueDate: '2025-03-25',
      dateReceived: '20.03.2025',
      dateCompleted: '25.03.2025',
      author: 'user2',
      status: 'completed',
      priority: 'medium',
    },
    {
      id: '4',
      title: 'Переписать приложение на Vue.js',
      description: 'Предложено полностью переписать фронтенд на Vue.',
      dateReceived: '18.03.2025',
      author: 'user3',
      status: 'rejected',
      priority: 'low',
    },
    {
      id: '5',
      title: 'Добавить темный режим',
      description: 'Поддержка dark mode через CSS variables и toggle-переключатель.',
      dateReceived: '28.03.2025',
      author: 'user4',
      status: 'incoming',
      priority: 'high',
    },
  ];

  // Личные задачи
  const [personalTasks, setPersonalTasks] = useState<FullTask[]>([
    {
      id: '6',
      title: 'Изучить новый фреймворк',
      description: 'Потратить 2 часа на изучение документации нового фреймворка.',
      dueDate: '2025-04-15',
      dateReceived: '1.07.2025',
      author: 'user1',
      status: 'active',
      priority: 'medium',
      isPersonal: true,
    },
    {
      id: '7',
      title: 'Рефакторинг компонента',
      description: 'Улучшить структуру основного компонента приложения.',
      dueDate: '2025-04-12',
      dateReceived: '2.07.2025',
      author: 'user1',
      status: 'active',
      priority: 'low',
      isPersonal: true,
    },
  ]);

  // Состояние задач
  const [tasks, setTasks] = useState<FullTask[]>(initialTasks);
  const [currentTab, setCurrentTab] = useState<'all' | 'completed' | 'rejected'>('all');

  // Получить данные пользователя по ID
  const getUserById = (id: string) => initialUsers.find(user => user.id === id);

  // Форматирование даты
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const [day, month, year] = dateString.split('.');
    return `${day}.${month}.${year}`;
  };

  // Вычисление времени выполнения задачи
  const getCompletionTime = (task: FullTask) => {
    if (!task.dateReceived || !task.dateCompleted) return 'Нет данных';
    
    try {
      const parseDate = (dateStr: string) => {
        const [day, month, year] = dateStr.split('.').map(Number);
        return new Date(year, month - 1, day);
      };
      
      const startDate = parseDate(task.dateReceived);
      const endDate = parseDate(task.dateCompleted);
      const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      return `Выполнено за ${diffDays} ${getDayWord(diffDays)}`;
    } catch (error) {
      console.error('Ошибка расчета времени выполнения:', error);
      return 'Ошибка расчета';
    }
  };

  // Склонение слова "день"
  const getDayWord = (days: number) => {
    const lastDigit = days % 10;
    const lastTwoDigits = days % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'дней';
    if (lastDigit === 1) return 'день';
    if (lastDigit >= 2 && lastDigit <= 4) return 'дня';
    return 'дней';
  };

  // Завершить задачу
  const completeTask = () => {
    if (!selectedTask) return;
    
    const now = new Date();
    const formattedDate = `${now.getDate()}.${now.getMonth() + 1}.${now.getFullYear()}`;
    const isLate = selectedTask.task.dueDate && new Date(selectedTask.task.dueDate) < now;
    const newStatus = isLate ? 'completedLate' : 'completed';
    
    if (selectedTask.isPersonal) {
      const newPersonalTasks = [...personalTasks];
      const updatedTask = { 
        ...newPersonalTasks[selectedTask.index], 
        status: newStatus,
        dateCompleted: formattedDate
      };
      newPersonalTasks.splice(selectedTask.index, 1);
      setPersonalTasks(newPersonalTasks);
      
      // Добавляем в общие задачи как выполненную
      setTasks(prev => [...prev, updatedTask]);
    } else {
      const newTasks = [...tasks];
      const updatedTask = { 
        ...newTasks[selectedTask.index], 
        status: newStatus,
        dateCompleted: formattedDate
      };
      newTasks.splice(selectedTask.index, 1);
      setTasks([...newTasks, updatedTask]);
    }
    
    closeModal();
  };

  // Открытие модального окна
  const openModal = (task: FullTask, index: number, isPersonal?: boolean) => {
    setSelectedTask({ task, index, isPersonal });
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
    
    const newTasks = [...tasks];
    const taskToAccept = newTasks[selectedTask.index];
    
    // Удаляем из общих задач
    newTasks.splice(selectedTask.index, 1);
    setTasks(newTasks);
    
    // Добавляем в личные задачи со статусом "active"
    const acceptedTask = {
      ...taskToAccept,
      status: 'active',
      isPersonal: true,
    };
    setPersonalTasks(prev => [...prev, acceptedTask]);
    
    closeModal();
  };

  // Отклонить задачу
  const rejectTask = () => {
    if (!selectedTask) return;
    
    const newTasks = [...tasks];
    const updatedTask = { ...newTasks[selectedTask.index], status: 'rejected' };
    newTasks.splice(selectedTask.index, 1);
    setTasks([...newTasks, updatedTask]);
    closeModal();
  };

  // Компонент таймера
  const CountdownTimer: React.FC<{ dueDate?: string }> = ({ dueDate }) => {
    const [countdown, setCountdown] = useState<string>('');
    
    useEffect(() => {
      const calculateCountdown = () => {
        try {
          if (!dueDate) {
            setCountdown('Без срока');
            return;
          }
          const deadline = new Date(dueDate);
          const now = new Date();
          const diff = deadline.getTime() - now.getTime();
          
          if (diff <= 0) {
            setCountdown('Просрочено');
            return;
          }
          
          const days = Math.floor(diff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
          setCountdown(`${days}д ${hours}ч`);
        } catch (error) {
          console.error('Ошибка расчёта:', error);
          setCountdown('Ошибка');
        }
      };
      
      calculateCountdown();
      const timer = setInterval(calculateCountdown, 3600000); // Каждый час
      return () => clearInterval(timer);
    }, [dueDate]);
    
    return <span className={`text-sm ${!dueDate ? 'text-gray-400' : countdown === 'Просрочено' ? 'text-red-500' : 'text-green-600'}`}>
      {dueDate ? `⏳ ${countdown}` : countdown}
    </span>;
  };

  // Приоритет задачи
  const PriorityBadge: React.FC<{ priority: 'low' | 'medium' | 'high' }> = ({ priority }) => {
    const priorityMap = {
      low: { text: 'Низкий', color: 'bg-blue-100 text-blue-800' },
      medium: { text: 'Средний', color: 'bg-yellow-100 text-yellow-800' },
      high: { text: 'Высокий', color: 'bg-red-100 text-red-800' },
    };
    
    return (
      <span className={`text-xs px-2 py-1 rounded-full ${priorityMap[priority].color}`}>
        {priorityMap[priority].text}
      </span>
    );
  };

  // Фильтрация задач
  const filteredTasks = (currentTab === 'all' 
    ? tasks.filter(t => t.status === 'incoming')
    : currentTab === 'completed'
      ? [...tasks.filter(t => t.status === 'completed'), ...tasks.filter(t => t.status === 'completedLate')]
      : tasks.filter(t => t.status === 'rejected')
  ).filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    
    return matchesSearch && matchesPriority;
  });

  // Создание новой задачи
  const createTask = () => {
    const now = new Date();
    const formattedDate = `${now.getDate()}.${now.getMonth() + 1}.${now.getFullYear()}`;
    
    const newTaskData: FullTask = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      dueDate: newTask.dueDate || undefined,
      dateReceived: formattedDate,
      author: newTask.isPersonal ? 'user1' : newTask.author, // Для личных задач всегда user1 (Алексей Петров)
      status: newTask.isPersonal ? 'active' : 'incoming',
      priority: newTask.priority || 'medium',
      isPersonal: newTask.isPersonal,
    };
    
    if (newTask.isPersonal) {
      setPersonalTasks(prev => [...prev, newTaskData]);
    } else {
      setTasks(prev => [...prev, newTaskData]);
    }
    
    setNewTask({
      title: '',
      description: '',
      dueDate: '',
      author: '',
      priority: 'medium',
      isPersonal: false,
    });
    
    setIsAdminPanelOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Шапка */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
          <button
            onClick={() => setIsAdminPanelOpen(true)}
            className="p-2 rounded-full hover:bg-gray-100 transition"
            title="Админ-панель"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </header>

      {/* Основной контент */}
      <main className="px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Личные задачи */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-gray-800">Мои задачи</h2>
              </div>
              
              <div className="space-y-3">
                {personalTasks.filter(t => t.status === 'active').map((task, index) => {
                  const user = getUserById(task.author);
                  return (
                    <div
                      key={`personal-${task.id}`}
                      onClick={() => openModal(task, index, true)}
                      className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <h3 className="font-medium text-gray-800">{task.title}</h3>
                        <PriorityBadge priority={task.priority || 'medium'} />
                      </div>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
                      <div className="mt-2 flex justify-between items-center">
                        <div className="flex items-center">
                          <span className="text-xs text-gray-500 mr-2">{user?.avatar || '👤'}</span>
                          <span className="text-xs text-gray-500">{formatDate(task.dateReceived)}</span>
                        </div>
                        <CountdownTimer dueDate={task.dueDate} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Основные задачи */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              {/* Фильтры */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-grow">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Поиск задач..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <select
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все задачи</option>
                  <option value="today">Сегодня</option>
                  <option value="week">На этой неделе</option>
                  <option value="month">В этом месяце</option>
                </select>
                <select
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="all">Все приоритеты</option>
                  <option value="low">Низкий</option>
                  <option value="medium">Средний</option>
                  <option value="high">Высокий</option>
                </select>
              </div>

              {/* Вкладки */}
              <div className="flex border-b border-gray-200 mb-4">
                <button
                  onClick={() => setCurrentTab('all')}
                  className={`px-4 py-2 font-medium text-sm mr-2 ${currentTab === 'all' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Все задачи
                </button>
                <button
                  onClick={() => setCurrentTab('completed')}
                  className={`px-4 py-2 font-medium text-sm mr-2 ${currentTab === 'completed' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Выполнено
                </button>
                <button
                  onClick={() => setCurrentTab('rejected')}
                  className={`px-4 py-2 font-medium text-sm mr-2 ${currentTab === 'rejected' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
                >
                  Отклонено
                </button>
              </div>

              {/* Список задач */}
              <div className="space-y-3">
                {filteredTasks.length > 0 ? (
                  filteredTasks.map((task, index) => {
                    const user = getUserById(task.author);
                    return (
                      <div
                        key={`${task.id}-${index}`}
                        onClick={() => openModal(task, index)}
                        className={`p-4 border rounded-lg hover:shadow-sm transition cursor-pointer ${
                          task.status === 'completedLate' ? 'border-orange-300 bg-orange-50' :
                          task.status === 'completed' ? 'border-green-300 bg-green-50' :
                          task.status === 'rejected' ? 'border-red-300 bg-red-50' :
                          'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-gray-800">{task.title}</h3>
                          <PriorityBadge priority={task.priority || 'medium'} />
                        </div>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
                        <div className="mt-3 flex justify-between items-center">
                          <div className="flex items-center">
                            <span className="text-xs bg-gray-100 rounded-full px-2 py-1 text-gray-700 flex items-center">
                              <span className="mr-1">{user?.avatar || '👤'}</span>
                              {user?.name.split(' ')[0] || task.author}
                            </span>
                            <span className="text-xs text-gray-500 ml-2">{formatDate(task.dateReceived)}</span>
                          </div>
                          {currentTab === 'completed' ? (
                            <span className="text-sm text-green-600">
                              {getCompletionTime(task)}
                            </span>
                          ) : (
                            <CountdownTimer dueDate={task.dueDate} />
                          )}
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center py-8">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">Нет задач</h3>
                    <p className="mt-1 text-sm text-gray-500">Создайте новую задачу или измените параметры фильтра</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Модальное окно админ-панели */}
      {isAdminPanelOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Новая задача</h2>
                <button
                  onClick={() => setIsAdminPanelOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Тип задачи</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setNewTask({...newTask, isPersonal: false})}
                      className={`px-3 py-2 rounded-md text-sm ${!newTask.isPersonal ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}
                    >
                      Общая задача
                    </button>
                    <button
                      onClick={() => setNewTask({...newTask, isPersonal: true})}
                      className={`px-3 py-2 rounded-md text-sm ${newTask.isPersonal ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}
                    >
                      Личная задача
                    </button>
                  </div>
                </div>
                
                {!newTask.isPersonal && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Автор</label>
                    <select
                      value={newTask.author}
                      onChange={(e) => setNewTask({...newTask, author: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Выберите автора</option>
                      {initialUsers.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name} ({user.role})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Приоритет</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({...newTask, priority: e.target.value as any})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="low">Низкий</option>
                    <option value="medium">Средний</option>
                    <option value="high">Высокий</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Название</label>
                  <input
                    type="text"
                    placeholder="Введите название задачи"
                    value={newTask.title}
                    onChange={(e) => setNewTask({...newTask, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Описание</label>
                  <textarea
                    placeholder="Введите описание задачи"
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Срок выполнения</label>
                  <input
                    type="date"
                    value={newTask.dueDate}
                    onChange={(e) => setNewTask({...newTask, dueDate: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    onClick={() => setIsAdminPanelOpen(false)}
                    className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 transition"
                  >
                    Отмена
                  </button>
                  <button
                    onClick={createTask}
                    disabled={!newTask.title || (!newTask.isPersonal && !newTask.author)}
                    className={`px-4 py-2 rounded-md text-white ${!newTask.title || (!newTask.isPersonal && !newTask.author) ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                  >
                    Создать задачу
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно задачи */}
      {isModalOpen && selectedTask && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <h2 className="text-xl font-bold text-gray-800">{selectedTask.task.title}</h2>
                <button
                  onClick={closeModal}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 whitespace-pre-line">{selectedTask.task.description}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                <div>
                  <div className="text-gray-500">Статус</div>
                  <div className="font-medium">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      selectedTask.task.status === 'active' ? 'bg-yellow-100 text-yellow-800' :
                      selectedTask.task.status === 'completed' ? 'bg-green-100 text-green-800' :
                      selectedTask.task.status === 'completedLate' ? 'bg-orange-100 text-orange-800' :
                      selectedTask.task.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {selectedTask.task.status === 'active' && 'В разработке'}
                      {selectedTask.task.status === 'completed' && 'Выполнено'}
                      {selectedTask.task.status === 'completedLate' && 'Выполнено после срока'}
                      {selectedTask.task.status === 'rejected' && 'Отклонено'}
                      {selectedTask.task.status === 'incoming' && 'Активная'}
                    </span>
                  </div>
                </div>
                
                <div>
                  <div className="text-gray-500">Приоритет</div>
                  <div className="font-medium">
                    <PriorityBadge priority={selectedTask.task.priority || 'medium'} />
                  </div>
                </div>
                
                <div>
                  <div className="text-gray-500">Дата создания</div>
                  <div className="font-medium">{formatDate(selectedTask.task.dateReceived)}</div>
                </div>
                
                <div>
                  <div className="text-gray-500">Срок выполнения</div>
                  <div className="font-medium">
                    {selectedTask.task.dueDate ? (
                      new Date(selectedTask.task.dueDate).toLocaleDateString('ru-RU')
                    ) : 'Не указан'}
                  </div>
                </div>
                
                {selectedTask.task.dateCompleted && (
                  <div>
                    <div className="text-gray-500">Дата завершения</div>
                    <div className="font-medium">{formatDate(selectedTask.task.dateCompleted)}</div>
                  </div>
                )}
                
                {selectedTask.task.status.includes('completed') && (
                  <div>
                    <div className="text-gray-500">Время выполнения</div>
                    <div className="font-medium">{getCompletionTime(selectedTask.task)}</div>
                  </div>
                )}
                
                <div className="col-span-2">
                  <div className="text-gray-500">Автор</div>
                  <div className="font-medium flex items-center">
                    <span className="mr-2">{getUserById(selectedTask.task.author)?.avatar || '👤'}</span>
                    {getUserById(selectedTask.task.author)?.name || selectedTask.task.author}
                  </div>
                </div>
              </div>
              
              {selectedTask.task.status === 'incoming' && (
                <div className="flex justify-end space-x-3">
                  <button
                    onClick={rejectTask}
                    className="px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 transition"
                  >
                    Отклонить
                  </button>
                  <button
                    onClick={acceptTask}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
                  >
                    Принять в работу
                  </button>
                </div>
              )}
              
              {selectedTask.task.status === 'active' && (
                <div className="flex justify-end">
                  <button
                    onClick={completeTask}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition"
                  >
                    Завершить
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;