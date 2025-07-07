import React from 'react';
import { useTasks } from '../../../shared/context/TasksContext';

const TaskList: React.FC = () => {
  const { tasks } = useTasks();

  return (
    <div>
      {tasks.map(task => (
        <div key={task.id} className="border p-4 rounded mb-2">
          <h3>{task.title}</h3>
          <p>{task.description}</p>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
