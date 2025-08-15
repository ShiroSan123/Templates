import React, {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useState,
  useRef,
} from 'react';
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

import { isWithinTimeFilter, TimeFilter } from './utils/taskFilter';
import { ReportsModal } from './components/ReportsModal';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AssignModalProps, AppUser } from '../../shared/types';


dayjs.extend(localizedFormat);
dayjs.locale(ruLocale);

/* ------------ UI helpers (glass / gradients / chips) ------------ */
const glassHeader = (dark: boolean) =>
  `sticky top-0 z-10 px-6 py-4 flex justify-between items-center shadow-sm backdrop-blur
   ${dark
     ? 'bg-gradient-to-br from-gray-900/80 to-gray-800/70 border-b border-gray-700'
     : 'bg-gradient-to-br from-white/80 to-gray-50/80 border-b border-gray-200'}`;

const glassPanel = (dark: boolean) =>
  `rounded-2xl border shadow-sm backdrop-blur
   ${dark ? 'bg-gray-800/70 border-gray-700' : 'bg-white/70 border-gray-200'}`;

const chip = (dark: boolean) =>
  `inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium
   ${dark ? 'bg-blue-900/30 text-blue-200' : 'bg-blue-100 text-blue-800'}`;

/* ------------ helpers (dark / light) ------------ */
const cardClasses = (dark: boolean) =>
  `p-6 rounded-xl shadow-lg transition-colors ${
    dark ? 'bg-gray-800 text-white border border-gray-700'
         : 'bg-gray-50 text-gray-900 border border-gray-200'
  }`;

const inputClasses = (dark: boolean) =>
  `${dark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
          : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
  } w-full p-2 border rounded`;

const buttonClasses = (dark: boolean, active = false) =>
  `px-4 py-2 rounded-lg transition-colors ${
    active ? 'bg-blue-600 text-white shadow'
           : dark ? 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                  : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
  }`;

/* ------------ DnD highlight helpers (фикс add class с пробелами) ------------ */
const addDropHighlight = (el: HTMLElement | null, dark: boolean) => {
  if (!el) return;
  if (dark) { el.classList.add('border-blue-400'); el.classList.add('bg-blue-900/30'); }
  else      { el.classList.add('border-blue-500'); el.classList.add('bg-blue-50');    }
};
const removeDropHighlight = (el: HTMLElement | null) => {
  if (!el) return;
  el.classList.remove('border-blue-400', 'bg-blue-900/30', 'border-blue-500', 'bg-blue-50');
};

/* ------------ types ------------ */
type Priority = 'low' | 'medium' | 'high';
type TabKey = 'all' | 'completed' | 'rejected';

interface FiltersState {
  search: string;
  priority: Priority | 'all';
  time: TimeFilter;
  assignee: 'all' | string;  // новый
  author: 'all' | string;    // новый
  onlyMine: boolean;         // новый
}

// Дискриминированные экшены
type FiltersAction =
  | { type: 'SET_SEARCH';    payload: string }
  | { type: 'SET_PRIORITY';  payload: Priority | 'all' }
  | { type: 'SET_TIME';      payload: TimeFilter }
  | { type: 'SET_ASSIGNEE';  payload: 'all' | string }
  | { type: 'SET_AUTHOR';    payload: 'all' | string }
  | { type: 'SET_ONLY_MINE'; payload: boolean }
  | { type: 'RESET' };

const INITIAL_FILTERS: FiltersState = {
  search: '',
  priority: 'all',
  time: 'all',
  assignee: 'all',
  author: 'all',
  onlyMine: false,
};

const filtersReducer = (state: FiltersState, action: FiltersAction): FiltersState => {
  switch (action.type) {
    case 'SET_SEARCH':    return { ...state, search: action.payload };
    case 'SET_PRIORITY':  return { ...state, priority: action.payload };
    case 'SET_TIME':      return { ...state, time: action.payload };
    case 'SET_ASSIGNEE':  return { ...state, assignee: action.payload, onlyMine: false };
    case 'SET_AUTHOR':    return { ...state, author: action.payload };
    case 'SET_ONLY_MINE': return { ...state, onlyMine: action.payload };
    case 'RESET':         return INITIAL_FILTERS;
    default:              return state;
  }
};

/* ------------ AssignModal ------------ */
const AssignModal: React.FC<AssignModalProps> = ({ isOpen, users, onAssign, onClose }) => {
  const [selectedUser, setSelectedUser] = useState('');
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 dark:text-white rounded-lg p-6 w-full max-w-md shadow-xl">
        <h3 className="text-lg font-medium mb-4">Назначить задачу</h3>
        <select
          className="w-full p-2 border rounded mb-4 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          value={selectedUser}
          onChange={(e) => setSelectedUser(e.target.value)}
        >
          <option value="">Выберите пользователя</option>
          {users.map((u) => (
            <option key={u.id} value={u.id}>
              {u.name}
            </option>
          ))}
        </select>
        <div className="flex justify-end space-x-3">
          <button
            className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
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

/* ------------ TasksPage ------------ */
const TasksPage: React.FC = () => {
  const { tasks, fetchTasks, updateTaskStatus, deleteTask } = useTasks();
  const { user } = useAuth();
  const { settings } = useAppContext(); // <-- darkMode lives here
  const dark = settings.darkMode;

  /* ------------- state ------------- */
  const [filters, dispatchFilters] = useReducer(filtersReducer, INITIAL_FILTERS);
  const [currentTab, setCurrentTab] = useState<TabKey>('all');

  const [isCreatorOpen, setCreatorOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<FullTask | null>(null);
  const [selectedTaskListType, setSelectedTaskListType] = useState<
    'myCurrent' | 'incoming' | 'assignedByMe' | 'completed' | 'other'
  >('other');

  const [showReports, setShowReports] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);
  const [taskToAssign, setTaskToAssign] = useState<string | null>(null);
  const [tempTask, setTempTask] = useState<FullTask | null>(null);
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  const [deletingTaskId, setDeletingTaskId] = useState<string | null>(null);

  const [dragOverStatus, setDragOverStatus] = useState<TaskStatus | null>(null);
  const dropTargetRef = useRef<HTMLDivElement | null>(null);

  const [users, setUsers] = useState<Record<string, { id: string; name: string }>>({});
  const [pagination, setPagination] = useState({ page: 1, pageSize: 50, total: 0 });

  const listRef = useRef<List>(null);
  const LIST_OVERSCAN_COUNT = 5;
  const MIN_HEIGHT = 600;
  const MAX_HEIGHT = 1200;
  const [itemHeights, setItemHeights] = useState<Record<number, number>>({});

  /* ------------- users ------------- */
  useEffect(() => {
    const loadUsers = async () => {
      const { data, error } = await supabase.from('profiles').select('id, name');
      if (error) return console.error(error);
      const map: Record<string, { id: string; name: string }> = {};
      data?.forEach((u) => (map[u.id] = u));
      setUsers(map);
    };
    loadUsers();
  }, []);

  /* ------------- tasks ------------- */
  const combinedTasks = useMemo(() => (tempTask ? [...tasks, tempTask] : tasks), [tasks, tempTask]);
  const cleanTasks = useMemo(() => combinedTasks.filter((t): t is FullTask => !!t), [combinedTasks]);

	/* ------------ quick stats (для хедера) ------------ */
	const stats = useMemo(() => ({
		incoming: cleanTasks.filter(t => t.status === 'incoming').length,
		active:   cleanTasks.filter(t => t.status === 'active').length,
		done:     cleanTasks.filter(t => t.status === 'completed' || t.status === 'completedLate').length,
	}), [cleanTasks]);

  const filteredTasks = useMemo(() => {
		const res = cleanTasks
			// табы
			.filter((t) => {
				if (currentTab === 'all') return t.status === 'incoming';
				if (currentTab === 'completed') return ['completed', 'completedLate'].includes(t.status);
				return t.status === 'rejected';
			})
			// приоритет
			.filter((t) => filters.priority === 'all' || t.priority === filters.priority)
			// время
			.filter((t) => isWithinTimeFilter(t, filters.time))
			// люди
			.filter((t) => (filters.assignee === 'all' ? true : t.assigned_to === filters.assignee))
			.filter((t) => (filters.author   === 'all' ? true : t.author_id   === filters.author))
			.filter((t) => (!filters.onlyMine ? true : t.assigned_to === user?.id))
			// поиск
			.filter((t) => {
				const q = filters.search.trim().toLowerCase();
				if (!q) return true;
				const title = (t.title ?? '').toLowerCase();
				const desc  = (t.description ?? '').toLowerCase();
				return title.includes(q) || desc.includes(q);
			});

		setPagination((p) => ({ ...p, total: res.length, page: 1 }));
		return res;
	}, [cleanTasks, filters, currentTab, user?.id]);

  const myTasks = useMemo(
    () => cleanTasks.filter((t) => t.assigned_to === user?.id && t.status === 'active'),
    [cleanTasks, user?.id]
  );
  const assignedByMe = useMemo(
    () =>
      cleanTasks.filter(
        (t) => (t as any).author_id === user?.id && t.assigned_to && t.assigned_to !== user?.id
      ),
    [cleanTasks, user?.id]
  );

	const assigneeOptions = useMemo(
		() => Array.from(
			new Set(cleanTasks.map(t => t.assigned_to).filter(Boolean) as string[])
		).map(id => ({ id, name: users[id]?.name ?? id })),
		[cleanTasks, users]
	);

	const authorOptions = useMemo(
		() => Array.from(
			new Set(cleanTasks.map(t => t.author_id).filter(Boolean) as string[])
		).map(id => ({ id, name: users[id]?.name ?? id })),
		[cleanTasks, users]
	);

  const paginatedTasks = useMemo(() => {
    const start = (pagination.page - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    return filteredTasks.slice(start, end);
  }, [filteredTasks, pagination.page, pagination.pageSize]);

  /* ------------- callbacks ------------- */

  const formatDateISO = (date: Date): string => {
    return date.toISOString().split('T')[0]; // '2025-07-14'
  };

  const handleOpenCreator = () => {
    const newTempTask: FullTask = {
      id: `temp-${Date.now()}`,
      title: 'Новая задача...',
      description: '',
      due_date: '',
      date_received: formatDateISO(new Date()),
      author_id: user?.id || '',
      status: 'incoming',
      priority: 'medium',
      is_personal: false,
      assigned_to: null,
      __isOptimistic: true,
    };
    setTempTask(newTempTask);
    setCreatorOpen(true);
  };

  const handleTaskCreated = async () => {
    setIsCreatingTask(false);
    setTempTask(null);
    await fetchTasks();
  };

  /* ------------- drag & drop ------------- */
  const handleDragStart = useCallback(
    (e: React.DragEvent<HTMLDivElement>, taskId: string, fromStatus: TaskStatus) => {
      e.dataTransfer.setData('taskId', taskId);
      e.dataTransfer.setData('fromStatus', fromStatus);
      e.dataTransfer.effectAllowed = 'move';
      dropTargetRef.current = e.currentTarget;
    },
    []
  );

  const clearDropTarget = () => {
		removeDropHighlight(dropTargetRef.current);
		dropTargetRef.current = null;
	};

  const handleDragEnd = useCallback(() => {
    clearDropTarget();
    setDragOverStatus(null);
  }, []);

  const handleDrop = useCallback(
    async (e: React.DragEvent<HTMLDivElement>, targetStatus: TaskStatus | 'assigned') => {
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
            assignedTo: undefined,
            isPersonal: targetStatus !== 'incoming',
          });
        }
        await fetchTasks();
      } catch (err) {
        console.error(err);
        toast.error('Ошибка при обновлении статуса задачи', { position: 'top-center', autoClose: 3000 });
      } finally {
        setDragOverStatus(null);
      }
    },
    [user, fetchTasks, updateTaskStatus]
  );

  const handleDragOver = useCallback(
		(e: React.DragEvent<HTMLDivElement>, status: TaskStatus | 'assigned') => {
			e.preventDefault();
			e.dataTransfer.dropEffect = 'move';
			clearDropTarget();
			dropTargetRef.current = e.currentTarget;
			addDropHighlight(dropTargetRef.current, dark);
			setDragOverStatus(status);
		},
		[dark]
	);

  const handleDragLeave = useCallback(() => {
    clearDropTarget();
    setDragOverStatus(null);
  }, []);

  const handleAssign = useCallback(
    async (userId: string) => {
      if (!taskToAssign) return;
      try {
        await updateTaskStatus(taskToAssign, 'active', { assignedTo: userId, isPersonal: true });
        await fetchTasks();
      } catch (err) {
        console.error(err);
        toast.error('Ошибка при назначении задачи', { position: 'top-center', autoClose: 3000 });
      } finally {
        setTaskToAssign(null);
      }
    },
    [taskToAssign, fetchTasks, updateTaskStatus]
  );

  // вычисление «типа списка» при открытии модалки — нужно для прав доступа
  const computeTaskListType = useCallback(
    (t: FullTask): 'myCurrent' | 'incoming' | 'assignedByMe' | 'completed' | 'other' => {
      if (t.status === 'completed' || (t as any).status === 'completedLate') return 'completed';
      if (currentTab === 'all') return 'incoming';
      if (currentTab === 'completed') return 'completed';
      if (currentTab === 'rejected') return 'other'; // отдельно не ограничиваем, но правило в модалке есть

      // если открыли из колонок слева:
      if (t.assigned_to === user?.id && t.status === 'active') return 'myCurrent';
      if ((t as any).author_id === user?.id && t.assigned_to && t.assigned_to !== user?.id)
        return 'assignedByMe';

      return 'other';
    },
    [currentTab, user?.id]
  );

  const openTask = useCallback(
    (t: FullTask) => {
      setSelectedTaskListType(computeTaskListType(t));
      setSelectedTask(t);
    },
    [computeTaskListType]
  );
  const closeTask = () => setSelectedTask(null);

  const acceptTask = async () => {
    if (!selectedTask || !user) return;
    try {
      await updateTaskStatus(selectedTask.id, 'active', { assignedTo: user.id, isPersonal: true });
      await fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error('Ошибка при принятии задачи', { position: 'top-center', autoClose: 3000 });
    } finally {
      closeTask();
    }
  };

  const rejectTask = async () => {
    if (!selectedTask) return;
    try {
      await updateTaskStatus(selectedTask.id, 'rejected');
      await fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error('Ошибка при отклонении задачи', { position: 'top-center', autoClose: 3000 });
    } finally {
      closeTask();
    }
  };

  const completeTask = async () => {
    if (!selectedTask) return;
    try {
      const now = new Date();
      const isLate = selectedTask.due_date ? new Date(selectedTask.due_date) < now : false;
      const newStatus: TaskStatus = isLate ? 'completedLate' : 'completed';
      await updateTaskStatus(selectedTask.id, newStatus, { dateCompleted: now.toISOString().split('T')[0] });
      await fetchTasks();
    } catch (err) {
      console.error(err);
      toast.error('Ошибка при завершении задачи', { position: 'top-center', autoClose: 3000 });
    } finally {
      closeTask();
    }
  };

  const removeTask = async (id: string) => {
    setDeletingTaskId(id);
    try {
      if (id.startsWith('temp-')) setTempTask(null);
      else {
        await deleteTask(id);
        await fetchTasks();
      }
    } catch (err) {
      console.error(err);
      toast.error('Ошибка при удалении задачи', { position: 'top-center', autoClose: 3000 });
    } finally {
      setDeletingTaskId(null);
    }
  };

  /* ------------- list helpers ------------- */
  const getItemSize = (index: number) => (itemHeights[index] ?? 30) + 10;

  const TaskRow = React.memo(
    ({ index, style, data }: { index: number; style: React.CSSProperties; data: FullTask[] }) => {
      const task = data[index];
      if (deletingTaskId === task.id) return null;
      const rowRef = useRef<HTMLDivElement | null>(null);

      useEffect(() => {
        if (rowRef.current) {
          const h = rowRef.current.getBoundingClientRect().height;
          setItemHeights((prev) => (prev[index] !== h ? { ...prev, [index]: h } : prev));
          if (listRef.current) listRef.current.resetAfterIndex(index);
        }
      }, [index, task.title, task.description, deletingTaskId]);

      return (
        <div
          style={style}
          className={`cursor-grab active:cursor-grabbing transition-all duration-200 px-0 ${
            dark ? 'text-white' : 'text-gray-900'
          }`}
          draggable={!task.__isOptimistic}
          onDragStart={!task.__isOptimistic ? (e) => handleDragStart(e, task.id, task.status) : undefined}
          onDragEnd={handleDragEnd}
        >
          <div ref={rowRef} className="px-2 w-full box-border">
  					<div className={`${dark ? 'hover:bg-gray-700/30' : 'hover:bg-gray-50'} rounded-xl transition-colors`}>
							<TaskCard
								task={task}
								authorName={users[task.author_id]?.name ?? task.author_id}
								assigneeName={task.assigned_to ? users[task.assigned_to]?.name : undefined}
								onClick={() => !task.__isOptimistic && openTask(task)}
								onDelete={() => removeTask(task.id)}
								className="w-full"
								mode="list"
								isDeleting={deletingTaskId === task.id}
								isOptimistic={task.__isOptimistic}
							/>
						</div>
          </div>
        </div>
      );
    }
  );

  /* ------------- styles ------------- */
  const containerClasses = clsx(
		glassPanel(dark),
		'flex flex-col flex-grow'
	);

  const emptyStateClasses = clsx(
    'flex h-full items-center justify-center',
    dark ? 'text-gray-400' : 'text-gray-500',
    dragOverStatus === 'incoming' && (dark ? 'text-blue-300' : 'text-blue-600')
  );

  /* ------------- pagination ------------- */
  const PaginationControls = () => {
    const totalPages = Math.ceil(pagination.total / pagination.pageSize);
    const startItem = (pagination.page - 1) * pagination.pageSize + 1;
    const endItem = Math.min(pagination.page * pagination.pageSize, pagination.total);

    return (
      <div className={`border-t py-3 px-4 rounded-b-2xl ${dark ? 'bg-gray-800/60 border-gray-700' : 'bg-white/60 border-gray-200'}`}>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className={`text-sm whitespace-nowrap ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
            Показано{' '}
            <span className="font-medium">
              {pagination.total === 0 ? 0 : startItem}-{pagination.total === 0 ? 0 : endItem}
            </span>{' '}
            из <span className="font-medium">{pagination.total}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPagination((p) => ({ ...p, page: Math.max(1, p.page - 1) }))}
              disabled={pagination.page === 1}
              className={`${buttonClasses(dark)} flex items-center text-sm disabled:opacity-50`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 mr-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Назад
            </button>

            <div
              className={`flex items-center gap-1 px-3 py-1 rounded-md text-sm ${
                dark ? 'bg-gray-700' : 'bg-gray-50'
              }`}
            >
              <span className="font-medium text-blue-600 dark:text-blue-400">{pagination.page}</span>
              <span className={dark ? 'text-gray-400' : 'text-gray-500'}>/</span>
              <span>{totalPages || 1}</span>
            </div>

            <button
              onClick={() => setPagination((p) => ({ ...p, page: p.page + 1 }))}
              disabled={pagination.page >= totalPages}
              className={`${buttonClasses(dark)} flex items-center text-sm disabled:opacity-50`}
            >
              Вперед
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4 ml-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-sm whitespace-nowrap ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
              На странице:
            </span>
            <select
              value={pagination.pageSize}
              onChange={(e) =>
                setPagination((p) => ({ ...p, pageSize: Number(e.target.value), page: 1 }))
              }
              className={`${inputClasses(dark)} px-2 py-1 text-sm focus:ring-blue-500 focus:border-blue-500`}
            >
              {[10, 20, 50, 100].map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    );
  };

  /* ------------- render ------------- */
  if (!user) {
    return (
      <div
        className={`flex flex-col items-center justify-center h-[60vh] p-6 space-y-6 ${
          dark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'
        }`}
      >
        <h2 className="text-lg font-semibold">Вы не авторизованы</h2>
        <p className="text-center max-w-xs">Чтобы просматривать или создавать задачи, войдите в систему.</p>
        <Link to="/login" className={`${buttonClasses(dark)} text-xl animate-pulse focus:outline-none focus:ring-2`}>
          Авторизоваться
        </Link>
      </div>
    );
  }

  const userRole: 'cto' | 'user' = user.role === 'cto' ? 'cto' : 'user';

  return (
    <div className={`min-h-screen ${dark
			? 'bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800'
			: 'bg-gradient-to-br from-white via-gray-50 to-gray-100'}`}>
      <header className={glassHeader(dark)}>
				<div className="flex items-center gap-3">
					<div className={`h-9 w-9 rounded-xl grid place-items-center
						${dark ? 'bg-blue-900/40 text-blue-200' : 'bg-blue-100 text-blue-700'}`}>
						📋
					</div>
					<div>
						<h1 className="text-xl font-semibold">Task Manager</h1>
						<div className="mt-1 flex flex-wrap gap-2">
							<span className={chip(dark)}>Входящие: <b className="ml-1">{stats.incoming}</b></span>
							<span className={chip(dark)}>Активные: <b className="ml-1">{stats.active}</b></span>
							<span className={chip(dark)}>Завершено: <b className="ml-1">{stats.done}</b></span>
						</div>
					</div>
				</div>

				{user.role === 'cto' && (
					<div className="flex items-center gap-2">
						<button
							onClick={() => setShowReports(true)}
							className={`${buttonClasses(dark)} flex items-center gap-2`}
							title="Отчёты"
						>
							<span>📊</span><span className="hidden sm:inline">Отчёты</span>
						</button>
						<button
							onClick={handleOpenCreator}
							className={`${buttonClasses(dark, true)} flex items-center gap-2`}
							title="Создать задачу"
							disabled={isCreatingTask}
						>
							{isCreatingTask ? <span className="animate-spin">⏳</span> : <span>＋</span>}
							<span className="hidden sm:inline">{isCreatingTask ? 'Создание…' : 'Новая задача'}</span>
						</button>
					</div>
				)}
			</header>

      <main className="p-6 grid lg:grid-cols-3 gap-6">
        <section className="space-y-6">
          {myTasks.length ? (
            <TaskColumn
              title="Мои текущие задачи"
              tasks={myTasks}
              userMap={users}
              onClick={openTask}
              onDelete={removeTask}
              onDragStart={handleDragStart}
              onDragEnd={handleDragEnd}
              onDrop={(e) => handleDrop(e, 'active')}
              onDragOver={(e) => handleDragOver(e, 'active')}
              onDragLeave={handleDragLeave}
              status="active"
              isDraggingOver={dragOverStatus === 'active'}
              darkMode={settings.darkMode}
            />
          ) : (
            <div className={glassPanel(dark)}>
							<div className="p-5">
								<h2 className="text-lg font-semibold mb-2">Мои текущие задачи</h2>
								<div className={`border-2 border-dashed rounded-xl p-8 text-center
									${dark ? 'border-gray-700 text-gray-400' : 'border-gray-200 text-gray-500'}`}>
									Задач нет
								</div>
							</div>
						</div>
          )}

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
						darkMode={settings.darkMode}

						enableFilters
						filterMode="both"             // автор + исполнитель
						showPriorityFilter
						showSearch
					/>
        </section>

        <section className="lg:col-span-2 flex flex-col gap-4">
          <TaskFilters
						filters={filters}
						dispatch={dispatchFilters}
						currentTab={currentTab}
						setCurrentTab={setCurrentTab}
						darkMode={dark}
						assignees={assigneeOptions}
						authors={authorOptions}
						currentUserId={user.id}
					/>

          <div
            className={containerClasses}
            style={{ minHeight: MIN_HEIGHT, maxHeight: MAX_HEIGHT }}
            onDragOver={(e) => handleDragOver(e, 'incoming')}
            onDrop={(e) => handleDrop(e, 'incoming')}
            onDragLeave={handleDragLeave}
          >
            <div className="pt-4 px-2 h-full">
              {paginatedTasks.length ? (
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
                      className="overflow-auto"
                    >
                      {TaskRow}
                    </List>
                  )}
                </AutoSizer>
              ) : (
                <div className={`flex h-full items-center justify-center p-8`}>
									<div className={`text-center space-y-2 ${dark ? 'text-gray-300' : 'text-gray-600'}`}>
										<div className="text-4xl">🗂️</div>
										<div className="text-sm">
											{dragOverStatus === 'incoming' ? 'Отпустите, чтобы переместить сюда' : 'Нет задач по текущим фильтрам'}
										</div>
									</div>
								</div>
              )}
            </div>
            <PaginationControls />
          </div>
        </section>
      </main>

      <AssignModal
        isOpen={assignModalOpen}
        users={Object.values(users).filter((u) => u.id !== user?.id)}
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
          darkMode={dark}
        />
      )}

      {showReports && (
        <ReportsModal onClose={() => setShowReports(false)} tasks={tasks} users={users as Record<string, AppUser>} />
      )}

      {selectedTask && (
        <TaskModal
          task={selectedTask}
          userMap={users}
          userId={user.id}
          userRole={userRole} 
          taskListType={selectedTaskListType}
          onAccept={acceptTask}
          onReject={rejectTask}
          onComplete={completeTask}
          onClose={closeTask}
          darkMode={dark}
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
        theme={dark ? 'dark' : 'light'}
      />
    </div>
  );
};

export default TasksPage;
