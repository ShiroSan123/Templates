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

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);


export const WorkloadChart: React.FC<WorkloadChartProps> = ({ tasks, users }) => {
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
        backgroundColor: '#60a5fa',
        borderRadius: 4,
      },
      {
        label: 'Завершенные задачи',
        data: userWorkload.map(user => user.completed),
        backgroundColor: '#34d399',
        borderRadius: 4,
      },
    ],
  };

  const chartOptions: ChartOptions<'bar'> = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: {
        display: true,
        text: 'Загрузка исполнителей',
        font: { size: 16, weight: 'bold' },
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw} задач`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { display: true, text: 'Количество задач' },
        ticks: { stepSize: 1 }
      },
      x: { title: { display: true, text: 'Исполнители' } }
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200">
      <div className="h-96 w-full">
        <Bar options={chartOptions} data={chartData} height={400} />
      </div>
    </div>
  );
};