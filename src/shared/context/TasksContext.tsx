import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';
import { FullTask } from '../types';

interface TasksContextType {
  tasks: FullTask[];
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<FullTask, 'id'>) => Promise<void>;
  assignTask: (taskId: string, userId: string) => Promise<void>;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<FullTask[]>([]);

  const fetchTasks = async () => {
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) console.error('Ошибка загрузки задач:', error);
    else setTasks(data as FullTask[]);
  };

  const createTask = async (task: Omit<FullTask, 'id'>) => {
    const { error } = await supabase
      .from('tasks')
      .insert([{
        title: task.title,
        description: task.description,
        due_date: task.due_date,
        date_received: task.date_received,
        author_id: task.author_id || null,     // ✅ исправлено
        status: task.status,
        priority: task.priority,
        is_personal: task.is_personal,
        assigned_to: task.assigned_to || null, // ✅ исправлено
      }]);

    if (error) console.error('Ошибка создания задачи:', error);
    else fetchTasks();
  };

  const assignTask = async (taskId: string, userId: string) => {
    const { error } = await supabase
      .from('tasks')
      .update({ assigned_to: userId })
      .eq('id', taskId);

    if (error) console.error('Ошибка назначения задачи:', error);
    else fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TasksContext.Provider value={{ tasks, fetchTasks, createTask, assignTask }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks must be used within TasksProvider');
  return context;
};
