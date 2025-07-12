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
        backgroundColor: '#4ade80',
        borderRadius: 4,
      },
      {
        label: 'Просрочено',
        data: weeklyData.map(d => d.overdue),
        backgroundColor: '#f87171',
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
        text: 'Статистика задач по неделям',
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
      x: { title: { display: true, text: 'Недели' } }
    },
    maintainAspectRatio: false,
  };

  return (
    <div className="space-y-6 p-4 bg-white rounded-lg shadow">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-green-50 p-4 rounded-lg border border-green-200">
          <h3 className="text-green-800 font-medium text-sm">Всего выполнено</h3>
          <p className="text-2xl font-bold text-green-600 mt-1">{totalCompleted}</p>
        </div>
        <div className="bg-red-50 p-4 rounded-lg border border-red-200">
          <h3 className="text-red-800 font-medium text-sm">Всего просрочено</h3>
          <p className="text-2xl font-bold text-red-600 mt-1">{totalOverdue}</p>
        </div>
      </div>
      
      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <div className="h-80 w-full">
          <Bar options={chartOptions} data={chartData} height={400} />
        </div>
      </div>

      <div className="text-xs text-gray-500 text-center">
        Данные за последние 8 недель
      </div>
    </div>
  );
};