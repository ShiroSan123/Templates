import React from 'react';
import { useTasks } from '../../../shared/context/TasksContext';

const PersonalTaskList: React.FC<{ userId: string }> = ({ userId }) => {
  const { tasks } = useTasks();
  const personalTasks = tasks.filter(t => t.isPersonal && t.author === userId);

  return (
    <div>
      <h2>Мои личные задачи</h2>
      {personalTasks.map(task => (
        <div key={task.id} className="border p-4 rounded mb-2">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  );
};

export default PersonalTaskList;
