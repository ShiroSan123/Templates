import React, { useCallback, useEffect, useMemo, useReducer, useState, useRef } from 'react';
import { VariableSizeList as List } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import ruLocale from 'dayjs/locale/ru';
import clsx from 'clsx';
import { Link } from 'react-router-dom';

import { useTasks } from '../../shared/context/TasksContext';
import { useAuth } from '../../shared/context/AuthContext';
import { useAppContext } from '@/app/AppContext';
import { FullTask, TaskStatus } from '../../shared/types';
import { supabase } from '../../shared/utils/supabaseClient';

import { TaskColumn } from './components/TaskColumn';
import { TaskFilters } from './components/TaskFilter';
import { TaskCreatorModal } from './components/TaskCreatorModal';
import { TaskModal } from './components/TaskModal';
import { TaskCard } from './components/TaskCard';

import { formatRuDate } from './utils/date';
import { isWithinTimeFilter, TimeFilter } from './utils/taskFilter';
import { ReportsModal } from './components/ReportsModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AssignModalProps, AppUser } from '../../shared/types';

dayjs.extend(localizedFormat);
dayjs.locale(ruLocale);

type Priority = 'low' | 'medium' | 'high';
type TabKey = 'all' | 'completed' | 'rejected';

interface FiltersState {
  search: string;
  priority: Priority | 'all';
  time: TimeFilter;
}

interface FiltersAction {
  type: 'SET_SEARCH' | 'SET_PRIORITY' | 'SET_TIME' | 'RESET';
  payload?: string;
}

const INITIAL_FILTERS: FiltersState = { search: '', priority: 'all', time: 'all' };

const filtersReducer = (state: FiltersState, action: FiltersAction): FiltersState => {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, search: action.payload ?? '' };
    case 'SET_PRIORITY':
      return { ...state, priority: (action.payload as Priority | 'all') ?? 'all' };
    case 'SET_TIME':
      return { ...state, time: (action.payload as TimeFilter) ?? 'all' };
    case 'RESET':
      return INITIAL_FILTERS;
    default:
      return state;
  }
};

const AssignModal: React.FC<AssignModalProps> = ({ isOpen, users, onAssign, onClose }) => {
  const [selectedUser, setSelectedUser] = useState('');
  const { settings } = useAppContext();
  const { darkMode } = settings;

  if (!isOpen) return null;

  return (
    <div className={`fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4 ${darkMode ? 'dark' : ''}`}>
      <div className={`rounded-lg p-6 w-full max-w-md shadow-xl ${darkMode ? 'bg-gray-800 text-white' : 'bg-white'}`}>
        <h3 className={`text-lg font-medium mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Назначить задачу</h3>
        <select
          className={`w-full p-2 border rounded mb-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
            darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
          }`}
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">Выберите пользователя</option>
          {users.map(user => (
            <option key={user.id} value={user.id}>{user.name}</option>
          ))}
        </select>
        <div className="flex justify-end space-x-3">
          <button
            className={`px-4 py-2 rounded-lg transition-colors ${
              darkMode ? 'bg-gray-700 hover:bg-gray-600 text-white' : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
            }`}
            onClick={onClose}
          >
            Отмена
          </button>
          <button
            className={`px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 ${
              darkMode ? 'hover:bg-blue-600' : 'hover:bg-blue-400'
            }`}
            disabled={!selectedUser}
            onClick={() => {
              onAssign(selectedUser);
              onClose();
            }}
          >
            Назначить
          </button>
        </div>
      </div>
    </div>
  );
};

const TasksPage: React.FC = () => {
  const { tasks, fetchTasks, updateTaskStatus, deleteTask } = useTasks();
  const { user } = useAuth();
  const { settings } = useAppContext();
  const { darkMode } = settings;

  const [filters, dispatchFilters] = useReducer(filtersReducer, INITIAL_FILTERS);
  const [currentTab, setCurrentTab] = useState<TabKey>('all');

  const [isCreatorOpen, setCreatorOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<FullTask | null>(null);
  const [showReports, setShowReports] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [taskToAssign, setTaskToAssign] = useState<string | null>(null);
  const [tempTask, setTempTask] = useState<FullTask | null>(null);
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);

  const [dragOverStatus, setDragOverStatus] = useState<TaskStatus | null>(null);
  const dropTargetRef = useRef<HTMLDivElement | null>(null);

  const [users, setUsers] = useState<Record<string, { id: string; name: string }>>({});

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 50,
    total: 0,
  });

  const listRef = useRef<List>(null);
  const LIST_OVERSCAN_COUNT = 5;

  const MIN_HEIGHT = 600;
  const MAX_HEIGHT = 1200;

  const [itemHeights, setItemHeights] = useState<Record<number, number>>({});

  useEffect(() => {
    const loadUsers = async () => {
      const { data, error } = await supabase.from('profiles').select('id, name');
      if (error) {
        console.error(error);
        return;
      }
      const usersMap: Record<string, { id: string; name: string }> = {};
      data?.forEach(u => {
        usersMap[u.id] = u;
      });
      setUsers(usersMap);
    };
    loadUsers();
  }, []);

  const combinedTasks = useMemo(() => (tempTask ? [...tasks, tempTask] : tasks), [tasks, tempTask]);

  const cleanTasks = useMemo(
    () => combinedTasks.filter((t): t is FullTask => !!t),
    [combinedTasks]
  );

  const filteredTasks = useMemo(() => {
    const filtered = cleanTasks
      .filter(t => {
        if (currentTab === 'all') return t.status === 'incoming';
        if (currentTab === 'completed') return ['completed', 'completedLate'].includes(t.status);
        return t.status === 'rejected';
      })
      .filter(t => filters.priority === 'all' || t.priority === filters.priority)
      .filter(t => isWithinTimeFilter(t, filters.time))
      .filter(t => {
        const q = filters.search.toLowerCase();
        return t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q);
      });

    setPagination(prev => ({
      ...prev,
      total: filtered.length,
      page: 1,
    }));

    return filtered;
  }, [cleanTasks, filters, currentTab]);

  const myTasks = useMemo(() => cleanTasks.filter(t => t.assigned_to === user?.id && t.status === 'active'), [cleanTasks, user?.id]);
  const assignedByMe = useMemo(() => cleanTasks.filter(t => t.author_id === user?.id && t.assigned_to && t.assigned_to !== user?.id), [cleanTasks, user?.id]);

  const paginatedTasks = useMemo(() => {
    const start = (pagination.page - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    return filteredTasks.slice(start, end);
  }, [filteredTasks, pagination.page, pagination.pageSize]);

  const handleOpenCreator = () => {
    const newTempTask: FullTask = {
      id: `temp-${Date.now()}`,
      title: 'Новая задача...',
      description: '',
      due_date: '',
      date_received: formatRuDate(new Date()),
      author_id: user?.id || '',
      status: 'incoming',
      priority: 'medium',
      is_personal: false,
      assigned_to: null,
      __isOptimistic: true
    };
    setTempTask(newTempTask);
    setCreatorOpen(true);
  };

  const handleTaskCreated = async () => {
    setIsCreatingTask(false);
    setTempTask(null);
    await fetchTasks();
  };

  const handleDragStart = useCallback((e: React.DragEvent<HTMLDivElement>, taskId: string, fromStatus: TaskStatus) => {
    e.dataTransfer.setData('taskId', taskId);
    e.dataTransfer.setData('fromStatus', fromStatus);
    e.dataTransfer.effectAllowed = 'move';
    dropTargetRef.current = e.currentTarget;
  }, []);

  const clearDropTarget = () => {
    if (dropTargetRef.current) {
      dropTargetRef.current.classList.remove(darkMode ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50');
    }
    dropTargetRef.current = null;
  };

  const handleDragEnd = useCallback(() => {
    clearDropTarget();
    setDragOverStatus(null);
  }, [darkMode]);

  const handleDrop = useCallback(async (e: React.DragEvent<HTMLDivElement>, targetStatus: TaskStatus | 'assigned') => {
    e.preventDefault();
    clearDropTarget();

    const taskId = e.dataTransfer.getData('taskId');
    const fromStatus = e.dataTransfer.getData('fromStatus') as TaskStatus;

    if (!taskId || !user) return;

    if (user.role !== 'cto' && fromStatus === 'active' && targetStatus !== 'completed') {
      toast.error('Задачу необходимо завершить', { position: 'top-center', autoClose: 3000 });
      setDragOverStatus(null);
      return;
    }

    try {
      if (targetStatus === 'active') {
        await updateTaskStatus(taskId, 'active', { assignedTo: user.id, isPersonal: true });
      } else if (targetStatus === 'assigned' && user.role === 'cto') {
        setTaskToAssign(taskId);
        setAssignModalOpen(true);
        return;
      } else {
        await updateTaskStatus(taskId, targetStatus as TaskStatus, {
          assignedTo: null,
          isPersonal: targetStatus !== 'incoming',
        });
      }
      await fetchTasks();
    } catch (error) {
      console.error('Failed to update task status:', error);
      toast.error('Ошибка при обновлении статуса задачи', { position: 'top-center', autoClose: 3000 });
    } finally {
      setDragOverStatus(null);
    }
  }, [user, fetchTasks, updateTaskStatus, darkMode]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>, status: TaskStatus | 'assigned') => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';

    if (dropTargetRef.current && dropTargetRef.current !== e.currentTarget) {
      dropTargetRef.current.classList.remove(darkMode ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50');
    }

    dropTargetRef.current = e.currentTarget;
    dropTargetRef.current.classList.add(darkMode ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50');
    setDragOverStatus(status);
  }, [darkMode]);

  const handleDragLeave = useCallback(() => {
    clearDropTarget();
    setDragOverStatus(null);
  }, [darkMode]);

  const handleAssign = useCallback(async (userId: string) => {
    if (!taskToAssign) return;

    try {
      await updateTaskStatus(taskToAssign, 'active', { assignedTo: userId, isPersonal: true });
      await fetchTasks();
    } catch (error) {
      console.error('Failed to assign task:', error);
      toast.error('Ошибка при назначении задачи', { position: 'top-center', autoClose: 3000 });
    } finally {
      setTaskToAssign(null);
    }
  }, [taskToAssign, fetchTasks, updateTaskStatus]);

  const openTask = useCallback((task: FullTask) => setSelectedTask(task), []);
  const closeTask = () => setSelectedTask(null);

  const acceptTask = async () => {
    if (!selectedTask || !user) return;
    try {
      await updateTaskStatus(selectedTask.id, 'active', { assignedTo: user.id, isPersonal: true });
      await fetchTasks();
    } catch (error) {
      console.error('Failed to accept task:', error);
      toast.error('Ошибка при принятии задачи', { position: "top-center", autoClose: 3000 });
    } finally {
      closeTask();
    }
  };

  const rejectTask = async () => {
    if (!selectedTask) return;
    try {
      await updateTaskStatus(selectedTask.id, 'rejected');
      await fetchTasks();
    } catch (error) {
      console.error('Failed to reject task:', error);
      toast.error('Ошибка при отклонении задачи', { position: "top-center", autoClose: 3000 });
    } finally {
      closeTask();
    }
  };

  const completeTask = async () => {
    if (!selectedTask) return;

    try {
      const now = new Date();
      const formatted = formatRuDate(now);
      const isLate = selectedTask.due_date ? new Date(selectedTask.due_date) < now : false;
      const newStatus: TaskStatus = isLate ? 'completedLate' : 'completed';

      await updateTaskStatus(selectedTask.id, newStatus, { dateCompleted: formatted });
      await fetchTasks();
    } catch (error) {
      console.error('Failed to complete task:', error);
      toast.error('Ошибка при завершении задачи', { position: "top-center", autoClose: 3000 });
    } finally {
      closeTask();
    }
  };

  const removeTask = async (id: string) => {
    setDeletingTaskId(id);
    try {
      if (id.startsWith('temp-')) {
        setTempTask(null);
      } else {
        await deleteTask(id);
        await fetchTasks();
      }
    } catch (error) {
      console.error('Failed to delete task:', error);
      toast.error('Ошибка при удалении задачи', { position: "top-center", autoClose: 3000 });
    } finally {
      setDeletingTaskId(null);
    }
  };

  const getItemSize = (index: number) => {
    return (itemHeights[index] ?? 30) + 10;
  };

  const TaskRow = React.memo(({ index, style, data }: { index: number; style: React.CSSProperties; data: FullTask[] }) => {
    const task = data[index];
    if (deletingTaskId === task.id) return null;

    const rowRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
      if (rowRef.current) {
        const height = rowRef.current.getBoundingClientRect().height;
        setItemHeights(prev => {
          if (prev[index] !== height) {
            const newHeights = { ...prev, [index]: height };
            if (listRef.current) {
              listRef.current.resetAfterIndex(index);
            }
            return newHeights;
          }
          return prev;
        });
      }
    }, [index, task.title, task.description, deletingTaskId]);

    return (
      <div 
        style={style} 
        className={`cursor-grab active:cursor-grabbing transition-all bg-red-300 duration-200 px-0 ${darkMode ? 'text-white' : 'text-gray-900'}`} 
        draggable={!task.__isOptimistic}
        onDragStart={!task.__isOptimistic ? (e) => handleDragStart(e, task.id, task.status) : undefined}
        onDragEnd={handleDragEnd}
      >
        <div ref={rowRef} className="px-2 w-full box-border">
          <TaskCard
            task={task}
            authorName={users[task.author_id]?.name ?? task.author_id}
            assigneeName={task.assigned_to ? users[task.assigned_to]?.name : undefined}
            onClick={() => !task.__isOptimistic && openTask(task)}
            onDelete={async () => {
              try {
                await removeTask(task.id);
              } catch (error) {
                console.error('Failed to delete task:', error);
              }
            }}
            className="w-full"
            mode="list"
            isDeleting={deletingTaskId === task.id}
            isOptimistic={task.__isOptimistic}
            darkMode={darkMode}
						draggable={!task.__isOptimistic}
						onDragStart={(e) => handleDragStart(e, task.id, task.status)}
						onDragEnd={handleDragEnd}
          />
        </div>
      </div>
    );
  });

  const containerClasses = clsx(
    'flex flex-col flex-grow rounded-2xl transition-all duration-200 border',
    darkMode ? 'bg-gray-800' : 'bg-white',
    dragOverStatus === 'incoming' ? (darkMode ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50') : ''
  );

  const emptyStateClasses = clsx(
    'flex h-full items-center justify-center',
    darkMode ? 'bg-gray-700 text-gray-300' : 'text-gray-500',
    dragOverStatus === 'incoming' ? (darkMode ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-100 text-blue-600') : ''
  );

  const PaginationControls = () => {
    const totalPages = Math.ceil(pagination.total / pagination.pageSize);
    const startItem = (pagination.page - 1) * pagination.pageSize + 1;
    const endItem = Math.min(pagination.page * pagination.pageSize, pagination.total);

    return (
      <div className={`border-t py-3 px-4 shadow-sm ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white'}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className={`text-sm whitespace-nowrap ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            Показано <span className="font-medium">{startItem}-{endItem}</span> из <span className="font-medium">{pagination.total}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPagination(prev => ({ ...prev, page: Math.max(1, prev.page - 1) }))}
              disabled={pagination.page === 1}
              className={`px-3 py-1 border rounded-md disabled:opacity-50 transition-colors flex items-center text-sm ${
                darkMode ? 'bg-gray-700 border-gray-600 hover:bg-gray-600 text-white' : 'hover:bg-gray-100 text-gray-800'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Назад
            </button>

            <div className={`flex items-center gap-1 px-3 py-1 rounded-md text-sm ${
              darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-50 text-gray-800'
            }`}>
              <span className="font-medium text-blue-600 dark:text-blue-400">{pagination.page}</span>
              <span className={darkMode ? 'text-gray-400' : 'text-gray-500'}>/</span>
              <span>{totalPages}</span>
            </div>

            <button
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
              disabled={pagination.page >= totalPages}
              className={`px-3 py-1 border rounded-md disabled:opacity-50 transition-colors flex items-center text-sm ${
                darkMode ? 'bg-gray-700 border-gray-600 hover:bg-gray-600 text-white' : 'hover:bg-gray-100 text-gray-800'
              }`}
            >
              Вперед
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-sm whitespace-nowrap ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>На странице:</span>
            <select
              value={pagination.pageSize}
              onChange={(e) => setPagination(prev => ({
                ...prev,
                pageSize: Number(e.target.value),
                page: 1,
              }))}
              className={`border rounded-md px-2 py-1 text-sm focus:ring-blue-500 focus:border-blue-500 ${
                darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
              }`}
            >
              {[10, 20, 50, 100].map(size => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  };

  if (!user) {
    return (
      <div className={`flex flex-col items-center justify-center h-[60vh] p-6 space-y-6 ${darkMode ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
        <h2 className="text-lg font-semibold">
          Вы не авторизованы
        </h2>

        <p className="text-center max-w-xs">
          Чтобы просматривать или создавать задачи, войдите в систему.
        </p>

        <Link
          to="/login"
          className={`px-5 py-2 rounded-2xl text-xl animate-pulse transition-colors duration-300
                      focus:outline-none focus:ring-2 ${
                        darkMode ? 'bg-teal-900 text-teal-300 focus:ring-teal-500' : 'bg-teal-100 text-teal-500 focus:ring-teal-300'
                      }`}
        >
          Авторизоваться
        </Link>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <header className={`border-b px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm ${
        darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      }`}>
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Task Manager</h1>
          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Вы вошли как {user.name}</p>
        </div>
        {user.role === 'cto' && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowReports(true)}
              className={`p-2 rounded-lg transition-colors flex items-center gap-1 ${
                darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-700'
              }`}
              title="Отчеты"
            >
              <span className="text-lg">📊</span>
              <span className="text-sm hidden sm:inline">Отчеты</span>
            </button>
            <button
              onClick={handleOpenCreator}
              className={`p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center gap-1 ${
                darkMode ? 'hover:bg-blue-600' : 'hover:bg-blue-400'
              }`}
              title="Создать задачу"
              disabled={isCreatingTask}
            >
              {isCreatingTask ? (
                <>
                  <span className="text-lg animate-spin">⏳</span>
                  <span className="text-sm hidden sm:inline">Создание...</span>
                </>
              ) : (
                <>
                  <span className="text-lg">+</span>
                  <span className="text-sm hidden sm:inline">Новая задача</span>
                </>
              )}
            </button>
          </div>
        )}
      </header>

      <main className="p-6 grid lg:grid-cols-3 gap-6">
        <section className="space-y-6">
          {/* Обновленный блок "Мои текущие задачи" */}
          <div className={`rounded-xl p-4 ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          } ${
            dragOverStatus === 'active' ? (darkMode ? 'border-blue-500 bg-blue-900/30' : 'border-blue-500 bg-blue-50') : ''
          }`}
            onDrop={(e) => handleDrop(e, 'active')}
            onDragOver={(e) => handleDragOver(e, 'active')}
            onDragLeave={handleDragLeave}
          >
            <h2 className={`text-lg font-semibold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>Мои текущие задачи</h2>
            <div className="space-y-3">
              {myTasks.length === 0 ? (
                <div className={`text-center py-8 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Нет текущих задач</div>
              ) : (
                myTasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('taskId', task.id);
                      e.dataTransfer.setData('fromStatus', task.status);
                      e.dataTransfer.effectAllowed = 'move';
                      handleDragStart(e, task.id, task.status);
                    }}
                    onDragEnd={handleDragEnd}
                    className="cursor-grab active:cursor-grabbing transition-transform duration-100"
                    data-task-id={task.id}
                  >
                    <TaskCard
                      task={task}
                      authorName={users[task.author_id]?.name ?? task.author_id}
                      assigneeName={task.assigned_to ? users[task.assigned_to]?.name : undefined}
                      onClick={() => openTask(task)}
                      onDelete={async () => {
                        try {
                          await removeTask(task.id);
                        } catch (error) {
                          console.error("Failed to delete task:", error);
                        }
                      }}
                      mode="list"
                      darkMode={darkMode}
											draggable={!task.__isOptimistic}
											onDragStart={(e) => handleDragStart(e, task.id, task.status)}
											onDragEnd={handleDragEnd}
                    />
                  </div>
                ))
              )}
            </div>
          </div>

          {user.role === 'cto' && (
            <TaskColumn
              title="Назначенные мной"
              tasks={assignedByMe}
              userMap={users}
              onClick={openTask}
              onDelete={removeTask}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDrop={(e) => handleDrop(e, 'assigned')}
              onDragOver={(e) => handleDragOver(e, 'assigned')}
              onDragLeave={handleDragLeave}
              status="assigned"
              isDraggingOver={dragOverStatus === 'assigned'}
              emptyMessage="Нет задач"
              darkMode={darkMode}
            />
          )}
        </section>

        <section className="lg:col-span-2 flex flex-col gap-4">
          <TaskFilters
            filters={filters}
            dispatch={dispatchFilters}
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
            darkMode={darkMode}
          />

          <div
            className={containerClasses}
            style={{ minHeight: MIN_HEIGHT, maxHeight: MAX_HEIGHT }}
            onDragOver={(e) => handleDragOver(e, 'incoming')}
            onDrop={(e) => handleDrop(e, 'incoming')}
            onDragLeave={handleDragLeave}
          >
            <div className="pt-4 px-2 h-full">
              {filteredTasks.length === 0 ? (
                <div className={emptyStateClasses}>
                  {dragOverStatus === 'incoming' ? 'Отпустите чтобы переместить сюда' : 'Нет задач'}
                </div>
              ) : (
                <AutoSizer>
                  {({ height, width }) => (
                    <List
                      ref={listRef}
                      height={height}
                      width={width}
                      itemCount={paginatedTasks.length}
                      itemSize={getItemSize}
                      itemData={paginatedTasks}
                      overscanCount={LIST_OVERSCAN_COUNT}
                      className={`overflow-auto ${darkMode ? 'scrollbar-dark' : 'scrollbar-light'}`}
                    >
                      {TaskRow}
                    </List>
                  )}
                </AutoSizer>
              )}
            </div>
            <PaginationControls />
          </div>
        </section>
      </main>

      <AssignModal
        isOpen={assignModalOpen}
        users={Object.values(users).filter(u => u.id !== user?.id)}
        onAssign={handleAssign}
        onClose={() => setAssignModalOpen(false)}
      />

      {isCreatorOpen && (
        <TaskCreatorModal
          onClose={() => {
            setCreatorOpen(false);
            setTempTask(null);
          }}
          onCreated={handleTaskCreated}
          user={user}
          users={users}
          darkMode={darkMode}
        />
      )}

      {showReports && (
        <ReportsModal
          onClose={() => setShowReports(false)}
          tasks={tasks}
          users={users as Record<string, AppUser>}
          darkMode={darkMode}
        />
      )}

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          userMap={users}
          userId={user.id}
          onAccept={acceptTask}
          onReject={rejectTask}
          onComplete={completeTask}
          onClose={closeTask}
          darkMode={darkMode}
        />
      )}

      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={darkMode ? 'dark' : 'light'}
      />
    </div>
  );
};

export default TasksPage;