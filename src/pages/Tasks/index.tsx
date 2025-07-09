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
  author: string;       // Кто создал задачу
  assignee: string;     // Кому назначена задача (обязательное поле)
  status: TaskStatus;
  priority?: 'low' | 'medium' | 'high';
  isGeneral?: boolean;   // Флаг общей задачи
}

const TasksPage: React.FC = () => {
  // Текущий авторизованный пользователь
  const [currentUser, setCurrentUser] = useState<User>({
    id: 'user1',
    name: 'Алексей Петров',
    role: 'Frontend Team Lead',
    avatar: '👨‍💻'
  });

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<{
    task: FullTask;
    isPersonal?: boolean;
  } | null>(null);

  // Фильтры
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [timeFilter, setTimeFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Админская панель
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState<boolean>(false);
  const [newTask, setNewTask] = useState<Omit<FullTask, 'id' | 'status' | 'dateReceived'> & { isGeneral: boolean }>({
    title: '',
    description: '',
    dueDate: '',
    author: currentUser.id,
    assignee: '', // По умолчанию пустое значение
    priority: 'medium',
    isGeneral: false
  });

  // Исходные данные пользователей
  const initialUsers: User[] = [
    { id: 'user1', name: 'Алексей Петров', role: 'Frontend Team Lead', avatar: '👨‍💻' },
    { id: 'user2', name: 'Артём', role: 'Lead Developer', avatar: '🧑‍💻' },
    { id: 'user3', name: 'Константин', role: 'Стажёр', avatar: '👨‍🎓' },
    { id: 'user4', name: 'Лариса', role: 'User Experience Lead', avatar: '👩‍🎨' },
  ];

  // Исходные общие задачи
  const initialTasks: FullTask[] = [
    {
      id: '1',
      title: 'Обновить дизайн формы входа',
      description: 'Сделать адаптивную верстку под мобильные устройства.',
      dueDate: '2025-04-10',
      dateReceived: '4.07.2025',
      author: 'user1',
      assignee: '', // Для общих задач исполнитель не назначается сразу
      status: 'incoming',
      priority: 'high',
      isGeneral: true
    },
    {
      id: '2',
      title: 'Интеграция с API платежей',
      description: 'Реализовать взаимодействие с новым платежным шлюзом.',
      dueDate: '2025-04-12',
      dateReceived: '2.07.2025',
      author: 'user1',
      assignee: '', // Для общих задач исполнитель не назначается сразу
      status: 'incoming',
      priority: 'medium',
      isGeneral: true
    },
  ];

  // Личные задачи (хранятся отдельно)
  const initialPersonalTasks: FullTask[] = [
    {
      id: '6',
      title: 'Изучить новый фреймворк',
      description: 'Потратить 2 часа на изучение документации нового фреймворка.',
      dueDate: '2025-04-15',
      dateReceived: '1.07.2025',
      author: 'user1',
      assignee: 'user1', // Назначено на себя
      status: 'active',
      priority: 'medium',
    },
    {
      id: '7',
      title: 'Рефакторинг компонента',
      description: 'Улучшить структуру основного компонента приложения.',
      dueDate: '2025-04-12',
      dateReceived: '2.07.2025',
      author: 'user1',
      assignee: 'user3', // Назначено на Константина
      status: 'active',
      priority: 'low',
    },
  ];

  // Состояние задач
  const [tasks, setTasks] = useState<FullTask[]>(initialTasks);
  const [personalTasks, setPersonalTasks] = useState<FullTask[]>(initialPersonalTasks);
  const [currentTab, setCurrentTab] = useState<'all' | 'completed' | 'rejected'>('all');

  // Получить данные пользователя по ID
  const getUserById = (id: string) => initialUsers.find(user => user.id === id);

  // Получить задачи текущего пользователя
  const getMyTasks = () => {
    return personalTasks.filter(task => 
      task.assignee === currentUser.id && task.status === 'active'
    );
  };

  // Получить задачи, назначенные текущим пользователем другим
  const getAssignedByMe = () => {
    return personalTasks.filter(task => 
      task.author === currentUser.id && task.assignee !== currentUser.id
    );
  };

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
    
    const updatedTask = { 
      ...selectedTask.task, 
      status: newStatus,
      dateCompleted: formattedDate
    };
    
    if (selectedTask.task.isGeneral) {
      setTasks(prev => prev.map(t => t.id === selectedTask.task.id ? updatedTask : t));
    } else {
      setPersonalTasks(prev => prev.filter(t => t.id !== selectedTask.task.id));
      setTasks(prev => [...prev, updatedTask]);
    }
    
    closeModal();
  };

  // Открытие модального окна
  const openModal = (task: FullTask, isPersonal?: boolean) => {
    setSelectedTask({ task, isPersonal });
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
    
    const taskToAccept = tasks.find(t => t.id === selectedTask.task.id);
    if (!taskToAccept) return;
    
    const acceptedTask = {
      ...taskToAccept,
      status: 'active',
      assignee: currentUser.id, // Назначаем на текущего пользователя
    };
    
    setTasks(prev => prev.filter(t => t.id !== selectedTask.task.id));
    setPersonalTasks(prev => [...prev, acceptedTask]);
    closeModal();
  };

  // Отклонить задачу
  const rejectTask = () => {
    if (!selectedTask) return;
    
    const updatedTask = { 
      ...selectedTask.task, 
      status: 'rejected' 
    };
    
    setTasks(prev => [
      ...prev.filter(t => t.id !== selectedTask.task.id),
      updatedTask
    ]);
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
    if (!newTask.isGeneral && !newTask.assignee) return;
    
    const now = new Date();
    const formattedDate = `${now.getDate()}.${now.getMonth() + 1}.${now.getFullYear()}`;
    
    const newTaskData: FullTask = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      dueDate: newTask.dueDate || undefined,
      dateReceived: formattedDate,
      author: currentUser.id,
      assignee: newTask.isGeneral ? '' : newTask.assignee, // Для общих задач исполнитель не назначается
      status: newTask.isGeneral ? 'incoming' : 'active',
      priority: newTask.priority || 'medium',
      isGeneral: newTask.isGeneral
    };
    
    if (newTask.isGeneral) {
      setTasks(prev => [...prev, newTaskData]);
    } else {
      setPersonalTasks(prev => [...prev, newTaskData]);
    }
    
    // Сброс формы
    setNewTask({
      title: '',
      description: '',
      dueDate: '',
      author: currentUser.id,
      assignee: '',
      priority: 'medium',
      isGeneral: false
    });
    
    setIsAdminPanelOpen(false);
  };

  // Получить список пользователей для выбора (исключая текущего)
  const getAvailableUsers = () => {
    return initialUsers.filter(user => user.id !== currentUser.id);
  };

  // Рендер личных задач текущего пользователя
  const renderMyTasks = () => {
    const myTasks = getMyTasks();
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Мои текущие задачи</h2>
        
        <div className="space-y-3">
          {myTasks.length > 0 ? (
            myTasks.map((task) => {
              const author = getUserById(task.author);
              return (
                <div
                  key={`my-${task.id}`}
                  onClick={() => openModal(task, true)}
                  className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-800">{task.title}</h3>
                    <PriorityBadge priority={task.priority || 'medium'} />
                  </div>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
                  <div className="mt-2 flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="text-xs text-gray-500 mr-2">{author?.avatar || '👤'}</span>
                      <span className="text-xs text-gray-500">от {author?.name.split(' ')[0]}</span>
                    </div>
                    <CountdownTimer dueDate={task.dueDate} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-4">
              <p className="text-gray-500">У вас нет активных задач</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Рендер задач, назначенных текущим пользователем другим
  const renderAssignedTasks = () => {
    const assignedTasks = getAssignedByMe();
    
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Назначенные мной задачи</h2>
        
        <div className="space-y-3">
          {assignedTasks.length > 0 ? (
            assignedTasks.map((task) => {
              const assignee = getUserById(task.assignee);
              return (
                <div
                  key={`assigned-${task.id}`}
                  onClick={() => openModal(task, true)}
                  className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="font-medium text-gray-800">{task.title}</h3>
                    <PriorityBadge priority={task.priority || 'medium'} />
                  </div>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
                  <div className="mt-2 flex justify-between items-center">
                    <div className="flex items-center">
                      <span className="text-xs text-gray-500 mr-2">{assignee?.avatar || '👤'}</span>
                      <span className="text-xs text-gray-500">для {assignee?.name.split(' ')[0]}</span>
                    </div>
                    <CountdownTimer dueDate={task.dueDate} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className="text-center py-4">
              <p className="text-gray-500">Вы не назначили ни одной задачи</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Шапка */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
            <p className="text-sm text-gray-500">
              Вы вошли как: <span className="font-medium">{currentUser.name}</span> ({currentUser.role})
            </p>
          </div>
          {currentUser.id === 'user1' && ( // Только для Алексея (админа)
            <button
              onClick={() => setIsAdminPanelOpen(true)}
              className="p-2 rounded-full hover:bg-gray-100 transition"
              title="Создать задачу"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </button>
          )}
        </div>
      </header>

      {/* Основной контент */}
      <main className="px-6 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Личная колонка */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            {renderMyTasks()}
            {renderAssignedTasks()}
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
                  filteredTasks.map((task) => {
                    const author = getUserById(task.author);
                    const assignee = getUserById(task.assignee);
                    return (
                      <div
                        key={task.id}
                        onClick={() => openModal(task)}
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
                          <div className="flex items-center space-x-2">
                            <span className="text-xs bg-gray-100 rounded-full px-2 py-1 text-gray-700 flex items-center">
                              <span className="mr-1">{author?.avatar || '👤'}</span>
                              {author?.name.split(' ')[0]}
                            </span>
                            {assignee && (
                              <span className="text-xs bg-blue-100 rounded-full px-2 py-1 text-blue-700 flex items-center">
                                <span className="mr-1">{assignee?.avatar || '👤'}</span>
                                {assignee?.name.split(' ')[0]}
                              </span>
                            )}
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

      {/* Модальное окно создания задачи */}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Тип задачи</label>
                  <div className="flex items-center space-x-4">
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        checked={!newTask.isGeneral}
                        onChange={() => setNewTask({...newTask, isGeneral: false})}
                        className="form-radio h-4 w-4 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Личная</span>
                    </label>
                    <label className="inline-flex items-center">
                      <input
                        type="radio"
                        checked={newTask.isGeneral}
                        onChange={() => setNewTask({...newTask, isGeneral: true})}
                        className="form-radio h-4 w-4 text-blue-600"
                      />
                      <span className="ml-2 text-gray-700">Общая</span>
                    </label>
                  </div>
                </div>
                
                {!newTask.isGeneral && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Назначить на</label>
                    <select
                      value={newTask.assignee}
                      onChange={(e) => setNewTask({...newTask, assignee: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Выберите исполнителя</option>
                      {getAvailableUsers().map((user) => (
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
                    disabled={!newTask.title || (!newTask.isGeneral && !newTask.assignee)}
                    className={`px-4 py-2 rounded-md text-white ${!newTask.title || (!newTask.isGeneral && !newTask.assignee) ? 'bg-blue-300 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                  >
                    Создать задачу
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Модальное окно просмотра задачи */}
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
                  <div className="text-gray-500">Автор</div>
                  <div className="font-medium flex items-center">
                    <span className="mr-2">{getUserById(selectedTask.task.author)?.avatar || '👤'}</span>
                    {getUserById(selectedTask.task.author)?.name || selectedTask.task.author}
                  </div>
                </div>
                
                {selectedTask.task.assignee && (
                  <div>
                    <div className="text-gray-500">Исполнитель</div>
                    <div className="font-medium flex items-center">
                      <span className="mr-2">{getUserById(selectedTask.task.assignee)?.avatar || '👤'}</span>
                      {getUserById(selectedTask.task.assignee)?.name || selectedTask.task.assignee}
                    </div>
                  </div>
                )}
                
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
              </div>
              
              {selectedTask.task.status === 'incoming' && !selectedTask.task.assignee && (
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
              
              {selectedTask.task.status === 'active' && selectedTask.task.assignee === currentUser.id && (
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