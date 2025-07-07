import React, { useState } from 'react';
import { useTasks } from '../../shared/context/TasksContext';
import { FullTask } from '../../shared/types';

const TasksPage: React.FC = () => {
  const { tasks, createTask } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [newTask, setNewTask] = useState<Omit<FullTask, 'id'>>({
    title: '',
    description: '',
    due_date: '',
    date_received: new Date().toISOString(),
    author_id: '',
    status: 'incoming',
    priority: 'medium',
  });

  const handleCreateTask = async () => {
    await createTask(newTask);
    setNewTask({
      title: '',
      description: '',
      due_date: '',
      date_received: new Date().toISOString(),
      author_id: '',
      status: 'incoming',
      priority: 'medium',
    });
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Task Manager</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 shadow"
        >
          + Новая задача
        </button>
      </header>

      <main>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <div key={task.id} className="bg-white p-5 rounded-lg shadow hover:shadow-md border border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">{task.title}</h2>
                <p className="text-gray-600 mb-3">{task.description}</p>
                <div className="flex justify-between items-center">
                  <span className={`px-3 py-1 text-xs rounded-full
                    ${task.priority === 'high' ? 'bg-red-100 text-red-800' :
                      task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-green-100 text-green-800'}
                  `}>
                    {task.priority === 'high' && 'Высокий'}
                    {task.priority === 'medium' && 'Средний'}
                    {task.priority === 'low' && 'Низкий'}
                  </span>
                  <span className="text-xs text-gray-500">{task.status}</span>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500">Нет задач для отображения.</p>
          )}
        </div>
      </main>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
            <h2 className="text-2xl font-bold mb-6">Создать новую задачу</h2>

            <input
              type="text"
              placeholder="Название"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Описание"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
              className="w-full mb-4 px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-50"
              >
                Отмена
              </button>
              <button
                onClick={handleCreateTask}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
