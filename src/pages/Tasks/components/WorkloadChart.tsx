import React, { useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions,
  ChartData,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { WorkloadChartProps } from '@/shared/types';
import { UserWorkload } from '@/shared/types';
import { useAppContext } from '@/app/AppContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const WorkloadChart: React.FC<WorkloadChartProps> = ({ tasks, users }) => {
  const { settings } = useAppContext();
  const { darkMode } = settings;

  const userWorkload = useMemo(() => {
    const workload: Record<string, UserWorkload> = {};

    tasks.forEach(task => {
      if (!task.assigned_to) return;
      
      const userId = task.assigned_to;
      const user = users[userId];
      
      if (!workload[userId]) {
        workload[userId] = {
          name: user?.name || 'Неизвестный',
          active: 0,
          completed: 0
        };
      }

      if (['completed', 'completedLate'].includes(task.status)) {
        workload[userId].completed++;
      } else if (task.status === 'active') {
        workload[userId].active++;
      }
    });

    return Object.values(workload)
      .sort((a, b) => (b.active + b.completed) - (a.active + a.completed));
  }, [tasks, users]);

  const chartData: ChartData<'bar'> = {
    labels: userWorkload.map(user => user.name),
    datasets: [
      {
        label: 'Активные задачи',
        data: userWorkload.map(user => user.active),
        backgroundColor: darkMode ? '#3b82f6' : '#60a5fa', // Более насыщенный синий для темной темы
        borderRadius: 4,
      },
      {
        label: 'Завершенные задачи',
        data: userWorkload.map(user => user.completed),
        backgroundColor: darkMode ? '#10b981' : '#34d399', // Более насыщенный зеленый для темной темы
        borderRadius: 4,
      },
    ],
  };

  const chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { 
        position: 'top',
        labels: {
          color: darkMode ? '#e5e7eb' : '#111827', // Цвет текста легенды
        }
      },
      title: {
        display: true,
        text: 'Загрузка исполнителей',
        font: { size: 16, weight: 'bold' },
        color: darkMode ? '#f3f4f6' : '#111827', // Цвет заголовка
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw} задач`
        },
        backgroundColor: darkMode ? '#374151' : '#ffffff', // Фон тултипа
        titleColor: darkMode ? '#f3f4f6' : '#111827', // Цвет заголовка тултипа
        bodyColor: darkMode ? '#e5e7eb' : '#4b5563', // Цвет текста тултипа
        borderColor: darkMode ? '#4b5563' : '#d1d5db', // Цвет границы тултипа
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { 
          display: true, 
          text: 'Количество задач',
          color: darkMode ? '#e5e7eb' : '#111827', // Цвет заголовка оси Y
        },
        ticks: { 
          stepSize: 1,
          color: darkMode ? '#9ca3af' : '#6b7280', // Цвет меток оси Y
        },
        grid: {
          color: darkMode ? '#4b5563' : '#e5e7eb', // Цвет сетки оси Y
        }
      },
      x: { 
        title: { 
          display: true, 
          text: 'Исполнители',
          color: darkMode ? '#e5e7eb' : '#111827', // Цвет заголовка оси X
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280', // Цвет меток оси X
        },
        grid: {
          color: darkMode ? '#4b5563' : '#e5e7eb', // Цвет сетки оси X
        }
      }
    },
    maintainAspectRatio: false,
  };

  return (
    <div className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
      <div className="h-96 w-full">
        <Bar options={chartOptions} data={chartData} height={400} />
      </div>
    </div>
  );
};