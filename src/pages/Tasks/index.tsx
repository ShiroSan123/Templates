import React, { useCallback, useEffect, useMemo, useReducer } from 'react';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import ruLocale from 'dayjs/locale/ru';

import { useTasks } from '../../shared/context/TasksContext';
import { useAuth } from '../../shared/context/AuthContext';
import { FullTask, TaskStatus } from '../../shared/types';
import { supabase } from '../../shared/utils/supabaseClient';

dayjs.extend(duration);
dayjs.extend(localizedFormat);
dayjs.locale(ruLocale);

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type Priority = 'low' | 'medium' | 'high';

type TimeFilter = 'all' | 'today' | 'week' | 'month';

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

/* -------------------------------------------------------------------------- */
/*                                 Reducer                                    */
/* -------------------------------------------------------------------------- */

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

const INITIAL_FILTERS: FiltersState = {
  search: '',
  priority: 'all',
  time: 'all',
};

/* -------------------------------------------------------------------------- */
/*                               UI helpers                                   */
/* -------------------------------------------------------------------------- */

const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => {
  const map = {
    low: {
      text: 'Низкий',
      cls: 'bg-blue-100 text-blue-800',
    },
    medium: {
      text: 'Средний',
      cls: 'bg-yellow-100 text-yellow-800',
    },
    high: {
      text: 'Высокий',
      cls: 'bg-red-100 text-red-800',
    },
  } as const;

  return (
    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[priority].cls}`}> {map[priority].text} </span>
  );
};

const CountdownTimer: React.FC<{ dueDate?: string }> = ({ dueDate }) => {
  const [now, setNow] = React.useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000); // обновляем каждую минуту
    return () => clearInterval(id);
  }, []);

  if (!dueDate) {
    return <span className="text-sm text-gray-400">Без срока</span>;
  }

  const diffMs = dayjs(dueDate).diff(now);
  if (diffMs <= 0) {
    return <span className="text-sm text-red-600">Просрочено</span>;
  }

  const d = dayjs.duration(diffMs);
  const text = `${d.days()}д ${d.hours()}ч ${d.minutes()}м`;

  return <span className="text-sm text-green-600">⏳ {text}</span>;
};

/* -------------------------------------------------------------------------- */
/*                               Task Card                                    */
/* -------------------------------------------------------------------------- */

interface TaskCardProps {
  task: FullTask;
  authorName: string;
  assigneeName?: string;
  onClick: () => void;
  mode: 'list' | 'column';
}

const TaskCard: React.FC<TaskCardProps> = ({ task, authorName, assigneeName, onClick, mode }) => {
  const statusCls = task.status === 'completedLate'
    ? 'border-orange-300 bg-orange-50'
    : task.status === 'completed'
      ? 'border-green-300 bg-green-50'
      : task.status === 'rejected'
        ? 'border-red-300 bg-red-50'
        : 'border-gray-200 hover:border-blue-300';

  const baseCls = mode === 'column'
    ? 'p-3 border rounded-lg'
    : 'p-4 border rounded-lg';

  return (
    <div
      onClick={onClick}
      className={`${baseCls} ${statusCls} hover:shadow-sm transition cursor-pointer`}
    >
      <div className="flex justify-between items-start">
        <h3 className="font-medium text-gray-800 line-clamp-1">{task.title}</h3>
        <PriorityBadge priority={task.priority || 'medium'} />
      </div>
      <p className="text-sm text-gray-600 mt-1 line-clamp-2">{task.description}</p>
      <div className="mt-3 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-xs bg-gray-100 rounded-full px-2 py-0.5 text-gray-700">{authorName}</span>
          {assigneeName && (
            <span className="text-xs bg-blue-100 rounded-full px-2 py-0.5 text-blue-700">{assigneeName}</span>
          )}
        </div>
        {['completed', 'completedLate'].includes(task.status) ? (
          <span className="text-sm text-green-600">{getCompletionTime(task)}</span>
        ) : (
          <CountdownTimer dueDate={task.due_date} />
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/*                             Helper functions                                */
/* -------------------------------------------------------------------------- */

const parseRuDate = (ddmmyyyy: string) => {
  const [day, month, year] = ddmmyyyy.split('.').map(Number);
  return dayjs().set('date', day).set('month', month - 1).set('year', year).toDate();
};

const formatRuDate = (iso: string | Date) => dayjs(iso).format('DD.MM.YYYY');

const getCompletionTime = (task: FullTask): string => {
  if (!task.date_received || !task.date_completed) return 'Нет данных';
  const start = parseRuDate(task.date_received);
  const end = parseRuDate(task.date_completed);
  const diff = Math.ceil(dayjs(end).diff(start, 'day', true));

  const lastDigit = diff % 10;
  const lastTwo = diff % 100;
  const word = lastTwo >= 11 && lastTwo <= 19 ? 'дней'
    : lastDigit === 1 ? 'день'
      : lastDigit >= 2 && lastDigit <= 4 ? 'дня'
        : 'дней';
  return `Выполнено за ${diff} ${word}`;
};

const isWithinTimeFilter = (task: FullTask, filter: TimeFilter): boolean => {
  if (filter === 'all') return true;
  if (!task.date_received) return false;

  const created = parseRuDate(task.date_received);
  const today = dayjs();

  switch (filter) {
    case 'today':
      return dayjs(created).isSame(today, 'day');
    case 'week':
      return dayjs(created).isSame(today, 'week');
    case 'month':
      return dayjs(created).isSame(today, 'month');
    default:
      return true;
  }
};

/* -------------------------------------------------------------------------- */
/*                                  Main                                      */
/* -------------------------------------------------------------------------- */

const TasksPage: React.FC = () => {
  const { tasks, fetchTasks, createTask, assignTask, updateTaskStatus } = useTasks();
  const { user } = useAuth();

  const [filters, dispatchFilters] = useReducer(filtersReducer, INITIAL_FILTERS);
  const [currentTab, setCurrentTab] = React.useState<TabKey>('all');
  const [isCreatorOpen, setCreatorOpen] = React.useState(false);
  const [selectedTask, setSelectedTask] = React.useState<FullTask | null>(null);

  /* ---------------------------------------------------------------------- */
  /*                             Users loading                              */
  /* ---------------------------------------------------------------------- */

  const [users, setUsers] = React.useState<Record<string, { id: string; name: string }>>({});

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase.from('profiles').select('id, name');
      if (error) console.error(error);
      else {
        const map: Record<string, { id: string; name: string }> = {};
        data.forEach(u => { map[u.id] = u; });
        setUsers(map);
      }
    };
    load();
  }, []);

  /* ---------------------------------------------------------------------- */
  /*                               Memoized                                 */
  /* ---------------------------------------------------------------------- */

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

  const myTasks = useMemo(() => tasks.filter(t => t.assigned_to === user?.id && t.status === 'active'), [tasks, user?.id]);
  const assignedByMe = useMemo(() => tasks.filter(t => t.author_id === user?.id && t.assigned_to && t.assigned_to !== user?.id), [tasks, user?.id]);

  /* ---------------------------------------------------------------------- */
  /*                             Handlers                                   */
  /* ---------------------------------------------------------------------- */

  const openTask = useCallback((task: FullTask) => setSelectedTask(task), []);
  const closeTask = () => setSelectedTask(null);

  const acceptTask = async () => {
    if (!selectedTask || !user) return;
    await assignTask(selectedTask.id, user.id);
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
    if (!selectedTask || !user) return;

    const now = new Date();
    const formatted = formatRuDate(now);
    const isLate = selectedTask.due_date ? new Date(selectedTask.due_date) < now : false;
    const newStatus: TaskStatus = isLate ? 'completedLate' : 'completed';
		const assignedTo = selectedTask.assigned_to;

    await updateTaskStatus(selectedTask.id, newStatus, formatted);
    await fetchTasks();
    closeTask();
  };

  /* ---------------------------------------------------------------------- */
  /*                               Render                                   */
  /* ---------------------------------------------------------------------- */

  if (!user) return <div className="p-6">Загрузка...</div>;

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Task Manager</h1>
          <p className="text-sm text-gray-500">Вы вошли как {user.name}</p>
        </div>
        {user.role === 'cto' && (
          <button
            onClick={() => setCreatorOpen(true)}
            className="p-2 rounded-full hover:bg-gray-100"
            title="Создать задачу"
          >
            +
          </button>
        )}
      </header>

      {/* Main */}
      <main className="p-6 grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <section className="space-y-6">
          <TaskColumn title="Мои текущие задачи" tasks={myTasks} userMap={users} onClick={openTask} />
          <TaskColumn title="Назначенные мной" tasks={assignedByMe} userMap={users} onClick={openTask} />
        </section>

        {/* Tasks list */}
        <section className="lg:col-span-2 space-y-4">
          <TaskFilters
            filters={filters}
            dispatch={dispatchFilters}
            currentTab={currentTab}
            setCurrentTab={setCurrentTab}
          />
          <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-3">
            {filteredTasks.length === 0 && <p className="text-center text-gray-500 py-8">Нет задач</p>}
            {filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                authorName={users[task.author_id]?.name ?? task.author_id}
                assigneeName={task.assigned_to ? users[task.assigned_to]?.name : undefined}
                onClick={() => openTask(task)}
                mode="list"
              />
            ))}
          </div>
        </section>
      </main>

      {isCreatorOpen && (
        <TaskCreatorModal
          onClose={() => setCreatorOpen(false)}
          onCreated={fetchTasks}
          user={user}
          users={users}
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
    </div>
  );
};

export default TasksPage;

/* -------------------------------------------------------------------------- */
/*                           TaskColumn component                             */
/* -------------------------------------------------------------------------- */

const TaskColumn: React.FC<{ title: string; tasks: FullTask[]; userMap: Record<string, any>; onClick: (t: FullTask) => void }> = ({ title, tasks, userMap, onClick }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4">
    <h2 className="text-lg font-semibold mb-4">{title}</h2>
    {tasks.length === 0 && <p className="text-gray-500 text-center py-4">Нет задач</p>}
    <div className="space-y-3">
      {tasks.map(t => (
        <TaskCard
          key={t.id}
          task={t}
          authorName={userMap[t.author_id]?.name ?? t.author_id}
          assigneeName={userMap[t.assigned_to]?.name}
          onClick={() => onClick(t)}
          mode="column"
        />
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*                          TaskFilters component                             */
/* -------------------------------------------------------------------------- */

interface TaskFiltersProps {
  filters: FiltersState;
  dispatch: React.Dispatch<FiltersAction>;
  currentTab: TabKey;
  setCurrentTab: React.Dispatch<React.SetStateAction<TabKey>>;
}

const TaskFilters: React.FC<TaskFiltersProps> = ({ filters, dispatch, currentTab, setCurrentTab }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
    <div className="flex flex-col sm:flex-row gap-3">
      {/* Search */}
      <input
        type="text"
        placeholder="Поиск..."
        value={filters.search}
        onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
        className="flex-grow px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      />
      {/* Priority */}
      <select
        value={filters.priority}
        onChange={e => dispatch({ type: 'SET_PRIORITY', payload: e.target.value })}
        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Все приоритеты</option>
        <option value="low">Низкий</option>
        <option value="medium">Средний</option>
        <option value="high">Высокий</option>
      </select>
      {/* Time */}
      <select
        value={filters.time}
        onChange={e => dispatch({ type: 'SET_TIME', payload: e.target.value })}
        className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
      >
        <option value="all">Все задачи</option>
        <option value="today">Сегодня</option>
        <option value="week">На этой неделе</option>
        <option value="month">В этом месяце</option>
      </select>
    </div>

    {/* Tabs */}
    <div className="flex border-b border-gray-200 pt-2">
      {(['all', 'completed', 'rejected'] as TabKey[]).map(tab => (
        <button
          key={tab}
          onClick={() => setCurrentTab(tab)}
          className={`px-4 py-2 text-sm font-medium mr-2 ${currentTab === tab ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-600 hover:text-gray-800'}`}
        >
          {tab === 'all' && 'Все'}
          {tab === 'completed' && 'Выполнено'}
          {tab === 'rejected' && 'Отклонено'}
        </button>
      ))}
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/*                          TaskModal component                               */
/* -------------------------------------------------------------------------- */

interface TaskModalProps {
  task: FullTask;
  userMap: Record<string, any>;
  userId: string;
  onAccept: () => void;
  onReject: () => void;
  onComplete: () => void;
  onClose: () => void;
}

const TaskModal: React.FC<TaskModalProps> = ({ task, userMap, userId, onAccept, onReject, onComplete, onClose }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 space-y-6">
        <header className="flex justify-between items-start">
          <h2 className="text-xl font-bold">{task.title}</h2>
          <button onClick={onClose} className="hover:text-gray-600">✕</button>
        </header>

        <p className="whitespace-pre-line text-gray-700">{task.description}</p>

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

        {/* Actions */}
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
};

/* -------------------------------------------------------------------------- */
/*                         TaskCreatorModal component                         */
/* -------------------------------------------------------------------------- */

interface TaskCreatorModalProps {
  onClose: () => void;
  onCreated: () => Promise<void>;
  user: { id: string };
  users: Record<string, { id: string; name: string }>;
}

const TaskCreatorModal: React.FC<TaskCreatorModalProps> = ({ onClose, onCreated, user, users }) => {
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
          {/* Task type */}
          <div className="flex gap-4">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="taskType"
                checked={!taskDraft.is_personal}
                onChange={() => setTaskDraft(prev => ({ ...prev, is_personal: false }))}
              /> Личная
            </label>
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="taskType"
                checked={taskDraft.is_personal}
                onChange={() => setTaskDraft(prev => ({ ...prev, is_personal: true }))}
              /> Общая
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
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
            </select>
          )}

          {/* Priority */}
          <select
            value={taskDraft.priority}
            onChange={e => setTaskDraft(prev => ({ ...prev, priority: e.target.value as Priority }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          >
            <option value="low">Низкий</option>
            <option value="medium">Средний</option>
            <option value="high">Высокий</option>
          </select>

          {/* Due date */}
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