import React, { useState } from 'react';
import { useTasks } from '../../../shared/context/TasksContext';
import { FullTask } from '../../../shared/types';

const AdminPanelModal: React.FC = () => {
  const { createTask } = useTasks();
  const [newTask, setNewTask] = useState<Omit<FullTask, 'id'>>({
    title: '',
    description: '',
    dueDate: '',
		dateReceived: '',
    author: '',
    status: 'incoming',
    priority: 'medium',
    isPersonal: false,
  });

  const handleSubmit = () => {
    createTask(newTask);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Название"
        value={newTask.title}
        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
      />
      <button onClick={handleSubmit}>Создать</button>
    </div>
  );
};

export default AdminPanelModal;
