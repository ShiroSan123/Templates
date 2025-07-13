import React, { useMemo } from 'react';
import { useAppContext } from '@/app/AppContext';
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
import { TasksDashboardProps } from '@/shared/types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const subWeeks = (date: Date, weeks: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() - weeks * 7);
  return result;
};

const isWithinInterval = (date: Date, interval: { start: Date; end: Date }): boolean => {
  return date >= interval.start && date <= interval.end;
};

const eachWeekOfInterval = (interval: { start: Date; end: Date }): Date[] => {
  const weeks: Date[] = [];
  let current = new Date(interval.start);
  
  while (current <= interval.end) {
    weeks.push(new Date(current));
    current = new Date(current);
    current.setDate(current.getDate() + 7);
  }
  
  return weeks;
};

export const TasksDashboard: React.FC<TasksDashboardProps> = ({ tasks }) => {
  const { settings: { darkMode } } = useAppContext();
  
  const { weeklyData, totalCompleted, totalOverdue } = useMemo(() => {
    const now = new Date();
    const weeks = eachWeekOfInterval({
      start: subWeeks(now, 8),
      end: now
    }).reverse();

    const weeklyData = weeks.map((weekStart, index) => {
      const weekEnd = index > 0 ? weeks[index - 1] : now;
      
      const weekTasks = tasks.filter(task => 
        task.date_received && isWithinInterval(
          new Date(task.date_received), 
          { start: weekStart, end: weekEnd }
        )
      );

      const completed = weekTasks.filter(t => 
        t.status === 'completed' || t.status === 'completedLate'
      ).length;

      const overdue = weekTasks.filter(t => 
        t.due_date && new Date(t.due_date) < new Date() && 
        !['completed', 'completedLate'].includes(t.status)
      ).length;

      return {
        week: new Intl.DateTimeFormat('ru-RU', {
          day: '2-digit',
          month: 'short'
        }).format(weekStart),
        completed,
        overdue
      };
    });

    const totalCompleted = tasks.filter(t => 
      ['completed', 'completedLate'].includes(t.status)
    ).length;

    const totalOverdue = tasks.filter(t => 
      t.due_date && new Date(t.due_date) < new Date() && 
      !['completed', 'completedLate'].includes(t.status)
    ).length;

    return { weeklyData, totalCompleted, totalOverdue };
  }, [tasks]);

  const chartData: ChartData<'bar'> = {
    labels: weeklyData.map(d => d.week),
    datasets: [
      {
        label: 'Выполнено',
        data: weeklyData.map(d => d.completed),
        backgroundColor: darkMode ? '#16a34a' : '#4ade80',
        borderRadius: 4,
      },
      {
        label: 'Просрочено',
        data: weeklyData.map(d => d.overdue),
        backgroundColor: darkMode ? '#dc2626' : '#f87171',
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
          color: darkMode ? '#e5e7eb' : '#374151'
        }
      },
      title: {
        display: true,
        text: 'Статистика задач по неделям',
        font: { size: 16, weight: 'bold' },
        color: darkMode ? '#f3f4f6' : '#111827'
      },
      tooltip: {
        callbacks: {
          label: (context) => `${context.dataset.label}: ${context.raw} задач`
        },
        backgroundColor: darkMode ? '#1f2937' : '#ffffff',
        titleColor: darkMode ? '#f3f4f6' : '#111827',
        bodyColor: darkMode ? '#e5e7eb' : '#374151',
        borderColor: darkMode ? '#4b5563' : '#d1d5db',
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: { 
          display: true, 
          text: 'Количество задач',
          color: darkMode ? '#e5e7eb' : '#374151'
        },
        ticks: { 
          stepSize: 1,
          color: darkMode ? '#9ca3af' : '#6b7280'
        },
        grid: {
          color: darkMode ? '#374151' : '#e5e7eb'
        }
      },
      x: { 
        title: { 
          display: true, 
          text: 'Недели',
          color: darkMode ? '#e5e7eb' : '#374151'
        },
        ticks: {
          color: darkMode ? '#9ca3af' : '#6b7280'
        },
        grid: {
          color: darkMode ? '#374151' : '#e5e7eb'
        }
      }
    },
    maintainAspectRatio: false,
  };

  return (
    <div className={`space-y-6 p-4 rounded-lg shadow ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-green-50 border-green-200'}`}>
          <h3 className={`font-medium text-sm ${darkMode ? 'text-green-200' : 'text-green-800'}`}>Всего выполнено</h3>
          <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-green-400' : 'text-green-600'}`}>{totalCompleted}</p>
        </div>
        <div className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-red-50 border-red-200'}`}>
          <h3 className={`font-medium text-sm ${darkMode ? 'text-red-200' : 'text-red-800'}`}>Всего просрочено</h3>
          <p className={`text-2xl font-bold mt-1 ${darkMode ? 'text-red-400' : 'text-red-600'}`}>{totalOverdue}</p>
        </div>
      </div>
      
      <div className={`p-4 rounded-lg border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-200'}`}>
        <div className="h-80 w-full">
          <Bar options={chartOptions} data={chartData} height={400} />
        </div>
      </div>

      <div className={`text-xs text-center ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        Данные за последние 8 недель
      </div>
    </div>
  );
};