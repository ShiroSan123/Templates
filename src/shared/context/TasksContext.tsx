import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';
import { FullTask, TaskStatus } from '../types';

interface TasksContextType {
  tasks: FullTask[];
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<FullTask, 'id'>) => Promise<void>;
  updateTaskStatus: (
    taskId: string,
    status: TaskStatus,
    options?: {
      assignedTo?: string | null;
      dateCompleted?: string;
      isPersonal?: boolean;
    }
  ) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<FullTask[]>([]);

  const fetchTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

	const formatDateISO = (date: Date): string => {
		return date.toISOString().split('T')[0]; // 'YYYY-MM-DD'
	};

  const createTask = async (task: Omit<FullTask, 'id'>) => {
		const safeTask = {
			...task,
			due_date: task.due_date ? formatDateISO(new Date(task.due_date)) : '',
			date_received: task.date_received ? formatDateISO(new Date(task.date_received)) : '',
			assigned_to: task.status === 'incoming' && task.assigned_to ? null : task.assigned_to,
		};

		const { data, error } = await supabase
			.from('tasks')
			.insert([safeTask])
			.select();

		if (error) throw error;
		if (data) setTasks(prev => [data[0], ...prev]);
	};

  const updateTaskStatus = async (
    taskId: string,
    status: TaskStatus,
    options?: {
      assignedTo?: string | null;
      dateCompleted?: string;
      isPersonal?: boolean;
    }
  ): Promise<void> => {
    const updates: Partial<FullTask> = {
      status,
      ...(options?.assignedTo !== undefined && { assigned_to: options.assignedTo }),
      ...(options?.dateCompleted && { date_completed: options.dateCompleted }),
      ...(options?.isPersonal !== undefined && { is_personal: options.isPersonal }),
    };

    const { data, error } = await supabase
      .from('tasks')
      .update(updates)
      .eq('id', taskId)
      .select();

    if (error) throw error;
    if (data) {
      setTasks(prev => prev.map(t => (t.id === taskId ? data[0] : t)));
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;
      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  useEffect(() => {
    fetchTasks();

    const subscription = supabase
      .channel('tasks_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tasks' },
        () => fetchTasks()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  return (
    <TasksContext.Provider value={{ tasks, fetchTasks, createTask, updateTaskStatus, deleteTask }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks must be used within TasksProvider');
  return context;
};