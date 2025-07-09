import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';
import { FullTask, TaskStatus } from '../types';

interface TasksContextType {
  tasks: FullTask[];
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<FullTask, 'id'>) => Promise<void>;
  updateTaskStatus: (taskId: string, status: TaskStatus, assignedTo?: string) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  assignTask: (taskId: string, userId: string) => Promise<void>;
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

  const assignTask = async (taskId: string, userId: string) => {
    try {
      // В реальном приложении здесь был бы PATCH запрос к API
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId 
            ? { 
                ...task, 
                assigned_to: userId,
                status: userId ? 'active' : 'incoming'
              } 
            : task
        )
      );
    } catch (error) {
      console.error('Failed to assign task:', error);
      throw error;
    }
  };

  const createTask = async (task: Omit<FullTask, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([task])
        .select();

      if (error) throw error;
      if (data) setTasks(prev => [data[0], ...prev]);
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const updateTaskStatus = async (taskId: string, status: TaskStatus, assignedTo?: string) => {
    try {
      const updates = {
        status,
        assigned_to: assignedTo || null,
        date_completed: status === 'completed' ? new Date().toISOString() : null
      };

      const { data, error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', taskId)
        .select();

      if (error) throw error;
      if (data) {
        setTasks(prev => prev.map(t => t.id === taskId ? data[0] : t));
      }
    } catch (error) {
      console.error('Error updating task:', error);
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

    // Подписка на изменения в реальном времени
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
    <TasksContext.Provider value={{ tasks, fetchTasks, createTask, updateTaskStatus, deleteTask, assignTask }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks must be used within TasksProvider');
  return context;
};
