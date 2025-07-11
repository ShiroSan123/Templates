import React, { useCallback, useEffect, useMemo, useReducer, useState } from 'react';
import dayjs from 'dayjs';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import ruLocale from 'dayjs/locale/ru';

import { useTasks } from '../../shared/context/TasksContext';
import { useAuth } from '../../shared/context/AuthContext';
import { FullTask, TaskStatus, AppUser } from '../../shared/types';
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

interface DragItem {
  taskId: string;
  fromStatus: TaskStatus;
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

interface AssignModalProps {
  isOpen: boolean;
  users: Array<{ id: string; name: string }>;
  onAssign: (userId: string) => void;
  onClose: () => void;
}

const AssignModal: React.FC<AssignModalProps> = ({ isOpen, users, onAssign, onClose }) => {
  const [selectedUser, setSelectedUser] = useState('');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-medium mb-4">Назначить задачу</h3>
        <select
          className="w-full p-2 border rounded mb-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            onClick={onClose}
          >
            Отмена
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50"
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

  const [filters, dispatchFilters] = useReducer(filtersReducer, INITIAL_FILTERS);
  const [currentTab, setCurrentTab] = useState<TabKey>('all');
  const [isCreatorOpen, setCreatorOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<FullTask | null>(null);
  const [showReports, setShowReports] = useState(false);
  const [draggedItem, setDraggedItem] = useState<DragItem | null>(null);
  const [dragOverStatus, setDragOverStatus] = useState<TaskStatus | null>(null);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [taskToAssign, setTaskToAssign] = useState<string | null>(null);

  const [users, setUsers] = useState<Record<string, { id: string; name: string }>>({});

  useEffect(() => {
    const loadUsers = async () => {
      const { data, error } = await supabase.from('profiles').select('id, name');
      if (error) {
        console.error(error);
        return;
      }
      const usersMap: Record<string, { id: string; name: string }> = {};
      data.forEach(u => {
        usersMap[u.id] = u;
      });
      setUsers(usersMap);
    };
    loadUsers();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks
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
  }, [tasks, filters, currentTab]);

  const myTasks = useMemo(
    () => tasks.filter(t => t.assigned_to === user?.id && t.status === 'active'),
    [tasks, user?.id],
  );

  const assignedByMe = useMemo(
    () => tasks.filter(t => t.author_id === user?.id && t.assigned_to && t.assigned_to !== user?.id),
    [tasks, user?.id],
  );

  const handleDragStart = useCallback((taskId: string, fromStatus: TaskStatus) => {
    setDraggedItem({ taskId, fromStatus });
  }, []);

  const handleDragEnd = useCallback(() => {
    setDraggedItem(null);
    setDragOverStatus(null);
  }, []);

const handleDrop = useCallback(async (targetStatus: TaskStatus | 'assigned') => {
  if (!draggedItem || !user) return;

  if (user.role !== 'cto' && draggedItem.fromStatus === 'active' && targetStatus !== 'completed') {
    toast.error('Задачу необходимо завершить', {
      position: "top-center",
      autoClose: 3000,
    });
    setDragOverStatus(null);
    return;
  }

  try {
    // При перемещении в "Мои задачи" - автоматическое назначение на текущего пользователя
    if (targetStatus === 'active') {
      await updateTaskStatus(
        draggedItem.taskId, 
        'active',
        {
          assignedTo: user.id,
          isPersonal: true
        }
      );
    } 
    // При перемещении в "Назначенные мной" - показываем модалку выбора пользователя (исключая себя)
    else if (targetStatus === 'assigned' && user.role === 'cto') {
      setTaskToAssign(draggedItem.taskId);
      setAssignModalOpen(true);
      return;
    }
    // Для остальных случаев
    else {
      await updateTaskStatus(
        draggedItem.taskId, 
        targetStatus as TaskStatus,
        {
          assignedTo: null,
          isPersonal: targetStatus !== 'incoming'
        }
      );
    }
    
    await fetchTasks();
  } catch (error) {
    console.error('Failed to update task status:', error);
  } finally {
    setDragOverStatus(null);
  }
}, [draggedItem, user, fetchTasks, updateTaskStatus]);

  const handleAssign = useCallback(async (userId: string) => {
    if (!taskToAssign) return;
    
    try {
      await updateTaskStatus(
        taskToAssign, 
        'active',
        {
          assignedTo: userId,
          isPersonal: true
        }
      );
      await fetchTasks();
    } catch (error) {
      console.error('Failed to assign task:', error);
    } finally {
      setTaskToAssign(null);
    }
  }, [taskToAssign, fetchTasks, updateTaskStatus]);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>, status: TaskStatus | 'assigned') => {
    e.preventDefault();
    if (draggedItem?.fromStatus !== status) {
      setDragOverStatus(status);
    }
  }, [draggedItem]);

  const handleDragLeave = useCallback(() => {
    setDragOverStatus(null);
  }, []);

  const openTask = useCallback((task: FullTask) => setSelectedTask(task), []);
  const closeTask = () => setSelectedTask(null);

  const acceptTask = async () => {
    if (!selectedTask || !user) return;
    await updateTaskStatus(
      selectedTask.id, 
      'active',
      {
        assignedTo: user.id,
        isPersonal: true
      }
    );
    await fetchTasks();
    closeTask();
  };

  const rejectTask = async () => {
    if (!selectedTask) return;
    await updateTaskStatus(selectedTask.id, 'rejected');
    await fetchTasks();
    closeTask();
  };

  const completeTask = async () => {
    if (!selectedTask) return;

    const now = new Date();
    const formatted = formatRuDate(now);
    const isLate = selectedTask.due_date ? new Date(selectedTask.due_date) < now : false;
    const newStatus: TaskStatus = isLate ? 'completedLate' : 'completed';

    await updateTaskStatus(
      selectedTask.id, 
      newStatus,
      {
        dateCompleted: formatted
      }
    );
    await fetchTasks();
    closeTask();
  };

  const removeTask = async (id: string) => {
    await deleteTask(id);
    await fetchTasks();
  };

  if (!user) return <div className="p-6">Загрузка...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-10 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
          <p className="text-sm text-gray-500">Вы вошли как {user.name}</p>
        </div>
        {user.role === 'cto' && (
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowReports(true)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors flex items-center gap-1 text-gray-700"
              title="Отчеты"
            >
              <span className="text-lg">📊</span>
              <span className="text-sm hidden sm:inline">Отчеты</span>
            </button>
            <button
              onClick={() => setCreatorOpen(true)}
              className="p-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors flex items-center gap-1"
              title="Создать задачу"
            >
              <span className="text-lg">+</span>
              <span className="text-sm hidden sm:inline">Новая задача</span>
            </button>
          </div>
        )}
      </header>

      <main className="p-6 grid lg:grid-cols-3 gap-6">
        <section className="space-y-6">
          <TaskColumn
            title="Мои текущие задачи"
            tasks={myTasks}
            userMap={users}
            onClick={openTask}
            onDelete={removeTask}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDrop={() => handleDrop('active')}
            onDragOver={(e) => handleDragOver(e, 'active')}
            onDragLeave={handleDragLeave}
            status="active"
            isDraggingOver={dragOverStatus === 'active'}
          />

          {user.role === 'cto' && (
            <TaskColumn
              title="Назначенные мной"
              tasks={assignedByMe}
              userMap={users}
              onClick={openTask}
              onDelete={removeTask}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDrop={() => handleDrop('assigned')}
              onDragOver={(e) => handleDragOver(e, 'assigned')}
              onDragLeave={handleDragLeave}
              status="assigned"
              isDraggingOver={dragOverStatus === 'assigned'}
              emptyMessage="Нет задач"
            />
          )}
        </section>

        <section className="lg:col-span-2 space-y-4">
          <TaskFilters
            filters={filters}
            dispatch={dispatchFilters}
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
          />
          <div 
            className={`bg-white border-2 rounded-lg p-4 space-y-3 transition-all duration-200 ${
              dragOverStatus === 'incoming' ? 'border-blue-400 bg-blue-50' : 'border-gray-200'
            } min-h-[300px]`}
            onDrop={() => handleDrop('incoming')}
            onDragOver={(e) => handleDragOver(e, 'incoming')}
            onDragLeave={handleDragLeave}
          >
            {filteredTasks.length === 0 ? (
              <div className={`text-center py-8 rounded-lg ${
                dragOverStatus === 'incoming' ? 'bg-blue-100 text-blue-600' : 'text-gray-500'
              }`}>
                {dragOverStatus === 'incoming' ? 'Отпустите чтобы переместить сюда' : 'Нет задач'}
              </div>
            ) : (
              filteredTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  authorName={users[task.author_id]?.name ?? task.author_id}
                  assigneeName={task.assigned_to ? users[task.assigned_to]?.name : undefined}
                  onClick={() => openTask(task)}
                  onDelete={() => removeTask(task.id)}
                  mode="list"
                  onDragStart={() => handleDragStart(task.id, task.status)}
                  onDragEnd={handleDragEnd}
                  draggable={true}
                />
              ))
            )}
          </div>
        </section>
      </main>

      <AssignModal
        isOpen={assignModalOpen}
        users={Object.values(users).filter(u => u.id !== user?.id)} // Исключаем текущего пользователя
        onAssign={handleAssign}
        onClose={() => setAssignModalOpen(false)}
      />

      {isCreatorOpen && (
        <TaskCreatorModal
          onClose={() => setCreatorOpen(false)}
          onCreated={fetchTasks}
          user={user}
          users={users}
        />
      )}

      {showReports && (
        <ReportsModal
          onClose={() => setShowReports(false)}
          tasks={tasks}
          users={users as Record<string, AppUser>}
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
    />
    </div>
  );
};

export default TasksPage;