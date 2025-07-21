import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';
import { FullTask, TaskStatus, TasksContextType } from '../types';

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<FullTask[]>([]);

	const updateTaskDescription = async (taskId: string, description: string) => {
		const { data, error } = await supabase
			.from('tasks')
			.update({ description })
			.eq('id', taskId)
			.select();

		if (error) throw error;
		if (data) {
			setTasks(prev => prev.map(t => (t.id === taskId ? data[0] : t)));
		}
	};

	const [isLoading, setIsLoading] = useState(false);

	const assignTask = async (taskId: string, userId: string) => {
		setIsLoading(true);
		try {
			await updateTaskStatus(taskId, 'active', { assignedTo: userId });
		} finally {
			setIsLoading(false);
		}
	};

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

  const createTask = async (task: Omit<FullTask, 'id'>) => {
    if (task.status === 'incoming' && task.assigned_to) {
      task = { ...task, assigned_to: null };
    }

    const { data, error } = await supabase
      .from('tasks')
      .insert([task])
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
    <TasksContext.Provider
			value={{
				tasks,
				fetchTasks,
				createTask,
				updateTaskStatus,
				updateTaskDescription,
				deleteTask,
				assignTask,
				isLoading,
			}}
		>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks must be used within TasksProvider');
  return context;
};