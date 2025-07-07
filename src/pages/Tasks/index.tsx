import React from 'react';
import { TasksProvider } from '../../shared/context/TasksContext';
import TaskList from '../../features/tasks/components/TaskList';
import PersonalTaskList from '../../features/tasks/components/PersonalTaskList';
import AdminPanelModal from '../../features/tasks/components/AdminPanelModal';
import { useAuth } from '../../shared/context/AuthContext';

const TasksPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <TasksProvider>
      <div className="p-4">
        <h1>Задачи</h1>
        {user && <PersonalTaskList userId={user.id} />}
        <TaskList />
        <AdminPanelModal />
      </div>
    </TasksProvider>
  );
};

export default TasksPage;
