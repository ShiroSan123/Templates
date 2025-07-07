import React, { createContext, useState, useEffect, useContext } from 'react';
import { supabase } from '../utils/supabaseClient';
import { FullTask } from '../types';

interface TasksContextType {
  tasks: FullTask[];
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<FullTask, 'id'>) => Promise<void>;
}

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export const TasksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<FullTask[]>([]);

  const fetchTasks = async () => {
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) console.error(error);
    else setTasks(data as FullTask[]);
  };

  const createTask = async (task: Omit<FullTask, 'id'>) => {
    const { error } = await supabase.from('tasks').insert([task]);
    if (error) console.error(error);
    else fetchTasks();
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <TasksContext.Provider value={{ tasks, fetchTasks, createTask }}>
      {children}
    </TasksContext.Provider>
  );
};

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) throw new Error('useTasks must be used within TasksProvider');
  return context;
};
