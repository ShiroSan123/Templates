import React, { useState } from 'react';
import { TasksDashboard } from './TasksDashboard';
import { WorkloadChart } from './WorkloadChart';
import { ReportsModalProps } from '@/shared/types';


export const ReportsModal: React.FC<ReportsModalProps> = ({ onClose, tasks, users }) => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'workload'>('dashboard');
  
  return (
    <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg p-6 w-full max-w-6xl max-h-[90vh] flex flex-col">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Отчеты по задачам</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-700 text-2xl"
            aria-label="Закрыть"
          >
            &times;
          </button>
        </div>
        
        <div className="flex border-b mb-4">
          <button 
            className={`px-4 py-2 font-medium ${
              activeTab === 'dashboard' 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('dashboard')}
          >
            Дашборд задач
          </button>
          <button 
            className={`px-4 py-2 font-medium ${
              activeTab === 'workload' 
                ? 'border-b-2 border-blue-500 text-blue-600' 
                : 'text-gray-500 hover:text-gray-700'
            }`}
            onClick={() => setActiveTab('workload')}
          >
            Загрузка исполнителей
          </button>
        </div>
        
        <div className="flex-1 overflow-auto">
          {activeTab === 'dashboard' && <TasksDashboard tasks={tasks} />}
          {activeTab === 'workload' && <WorkloadChart tasks={tasks} users={users} />}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded text-gray-700"
          >
            Закрыть
          </button>
        </div>
      </div>
    </div>
  );
};