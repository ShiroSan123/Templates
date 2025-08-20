import React, { createContext, useState, useEffect, useContext, useRef, startTransition } from 'react';
import { supabase } from '../utils/supabaseClient';
import { FullTask, TaskStatus, TasksContextType } from '../types';
import { uploadTaskFiles, listTaskFiles, createSignedUrl, removeTaskFile } from '@/pages/Tasks/utils/storage';
import { TaskAttachment } from '../types';

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<FullTask[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const isMounted = useRef(true);

  const fetchTasks = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      if (isMounted.current) setTasks(data || []);
    } catch (e) {
      console.error('Error fetching tasks:', e);
    } finally {
      if (isMounted.current) setIsLoading(false);
    }
  };

  const createTask = async (task: Omit<FullTask, 'id'>) => {
    // Нельзя создавать incoming с assigned_to
    if (task.status === 'incoming' && task.assigned_to) {
      task = { ...task, assigned_to: null };
    }
    const { data, error } = await supabase.from('tasks').insert([task]).select();
    if (error) throw error;
    if (data) startTransition(() => setTasks(prev => [data[0], ...prev]));
  };

  const updateTaskDescription = async (taskId: string, description: string) => {
    const { data, error } = await supabase
      .from('tasks')
      .update({ description })
      .eq('id', taskId)
      .select();
    if (error) throw error;
    if (data) startTransition(() => setTasks(prev => prev.map(t => (t.id === taskId ? data[0] : t))));
  };

  const updateTaskStatus = async (
    taskId: string,
    status: TaskStatus,
    options?: { assignedTo?: string | null; dateCompleted?: string; isPersonal?: boolean }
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
    if (data) startTransition(() => setTasks(prev => prev.map(t => (t.id === taskId ? data[0] : t))));
  };

  const deleteTask = async (taskId: string) => {
    const { error } = await supabase.from('tasks').delete().eq('id', taskId);
    if (error) throw error;
    startTransition(() => setTasks(prev => prev.filter(t => t.id !== taskId)));
  };

  // Подписка без рефетча: применяем дельты
  useEffect(() => {
    fetchTasks();

    const channel = supabase
      .channel('tasks_changes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'tasks' }, (payload: any) => {
        const row = payload.new as FullTask;
        startTransition(() => setTasks(prev => (prev.find(t => t.id === row.id) ? prev : [row, ...prev])));
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'tasks' }, (payload: any) => {
        const row = payload.new as FullTask;
        startTransition(() => setTasks(prev => prev.map(t => (t.id === row.id ? row : t))));
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'tasks' }, (payload: any) => {
        const row = payload.old as { id: string };
        startTransition(() => setTasks(prev => prev.filter(t => t.id !== row.id)));
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const assignTask = async (taskId: string, userId: string) => {
    setIsLoading(true);
    try {
      await updateTaskStatus(taskId, 'active', { assignedTo: userId });
    } finally {
      if (isMounted.current) setIsLoading(false);
    }
  };

	// Storage

	const addAttachments = async (taskId: string, files: File[]) => {
		// 1) загрузка в Storage
		const uploaded = await uploadTaskFiles(taskId, files);

		// 2) подготовка метаданных
		const toAppend: TaskAttachment[] = uploaded.map(u => ({
			name: u.name,
			path: u.path,
			size: u.size,
			mime: u.mime,
			uploaded_at: new Date().toISOString(),
		}));

		// 3) merge с текущими
		const current = tasks.find(t => t.id === taskId)?.attachments ?? [];
		const next = [...current, ...toAppend];

		// 4) обновление БД
		const { data, error } = await supabase
			.from('tasks')
			.update({ attachments: next })
			.eq('id', taskId)
			.select();

		if (error) throw error;
		if (data) {
			startTransition(() =>
				setTasks(prev => prev.map(t => (t.id === taskId ? data[0] : t)))
			);
		}
	};

	const deleteAttachment = async (taskId: string, path: string) => {
		await removeTaskFile(path);
		// синхроним БД
		const task = tasks.find(t => t.id === taskId);
		if (!task) return;
		const next = (task.attachments || []).filter(a => a.path !== path);

		const { data, error } = await supabase
			.from('tasks')
			.update({ attachments: next })
			.eq('id', taskId)
			.select();
		if (error) throw error;
		if (data) startTransition(() => setTasks(prev => prev.map(t => (t.id === taskId ? data[0] : t))));
	};

	const getAttachmentUrl = async (path: string) => {
		// private-bucket → выдаём подписанный URL
		return await createSignedUrl(path);
	};

	const listFilesForTask = async (taskId: string) => {
		return await listTaskFiles(taskId);
	};

  return (
    <TasksContext.Provider value={{
      tasks,
      fetchTasks,
      createTask,
      updateTaskStatus,
      updateTaskDescription,
      deleteTask,
      assignTask,
      isLoading,
			addAttachments,
			deleteAttachment,
			getAttachmentUrl,
			listFilesForTask
    }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used within TasksProvider');
  return ctx;
};