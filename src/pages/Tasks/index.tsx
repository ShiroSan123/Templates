import React, { useCallback, useEffect, useMemo, useReducer } from 'react';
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

/* --------------------------------------------------------------------- */
/*   Инициализация Day.js                                                */
/* --------------------------------------------------------------------- */

dayjs.extend(localizedFormat);
dayjs.locale(ruLocale);

/* --------------------------------------------------------------------- */
/*   Типы фильтрации                                                     */
/* --------------------------------------------------------------------- */

export type Priority = 'low' | 'medium' | 'high';
export type TabKey = 'all' | 'completed' | 'rejected';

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

/* --------------------------------------------------------------------- */
/*   Компонент страницы                                                  */
/* --------------------------------------------------------------------- */

const TasksPage: React.FC = () => {
  const { tasks, fetchTasks, assignTask, updateTaskStatus, deleteTask } = useTasks();
  const { user } = useAuth();

  const [filters, dispatchFilters] = useReducer(filtersReducer, INITIAL_FILTERS);
  const [currentTab, setCurrentTab] = React.useState<TabKey>('all');
  const [isCreatorOpen, setCreatorOpen] = React.useState(false);
  const [selectedTask, setSelectedTask] = React.useState<FullTask | null>(null);
  const [showReports, setShowReports] = React.useState(false); // Добавьте это состояние

  /* ------------------------------------------------------------------ */
  /*   Загрузка списка пользователей                                    */
  /* ------------------------------------------------------------------ */

  const [users, setUsers] = React.useState<Record<string, { id: string; name: string }>>({});

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase.from('profiles').select('id, name');
      if (error) {
        console.error(error);
        return;
      }
      const map: Record<string, { id: string; name: string }> = {};
      data.forEach(u => {
        map[u.id] = u;
      });
      setUsers(map);
    };
    load();
  }, []);

  /* ------------------------------------------------------------------ */
  /*   Мемоизированные представления                                   */
  /* ------------------------------------------------------------------ */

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

  /* ------------------------------------------------------------------ */
  /*   Обработчики                                                      */
  /* ------------------------------------------------------------------ */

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
    if (!selectedTask) return;

    const now = new Date();
    const formatted = formatRuDate(now);
    const isLate = selectedTask.due_date ? new Date(selectedTask.due_date) < now : false;
    const newStatus: TaskStatus = isLate ? 'completedLate' : 'completed';

    await updateTaskStatus(selectedTask.id, newStatus, formatted);
    await fetchTasks();
    closeTask();
  };

	const removeTask = async (id: string) => {
		await deleteTask(id);
		await fetchTasks();         // обновляем локальный стейт после удаления
	};

  /* ------------------------------------------------------------------ */
  /*   Разметка                                                         */
  /* ------------------------------------------------------------------ */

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
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowReports(true)}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          title="Отчеты"
        >
          <span className="text-lg">📊</span>
        </button>
        <button
          onClick={() => setCreatorOpen(true)}
          className="p-2 rounded-full hover:bg-gray-100 transition-colors"
          title="Создать задачу"
        >
          <span className="text-lg">+</span>
        </button>
      </div>
    )}
  </header>

      {/* Main */}
      <main className="p-6 grid lg:grid-cols-3 gap-6">
				<section className="space-y-6">
					<TaskColumn
						title="Мои текущие задачи"
						tasks={myTasks}
						userMap={users}
						onClick={openTask}
						onDelete={removeTask}          // ← добавлено
					/>

					<TaskColumn
						title="Назначенные мной"
						tasks={assignedByMe}
						userMap={users}
						onClick={openTask}
						onDelete={removeTask}          // ← добавлено
					/>
				</section>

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
								onDelete={() => removeTask(task.id)}    // ← было onDelete={() => onDelete(t.id)}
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
      {showReports && (
        <ReportsModal
          onClose={() => setShowReports(false)}
          tasks={tasks}
          users={users as Record<string, AppUser>} // Явное приведение типа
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