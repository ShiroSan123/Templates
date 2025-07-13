import React from 'react';
import { Chart } from 'react-google-charts';
import { useAppContext } from '@/app/AppContext';

const Dashboard = () => {
  const { settings } = useAppContext();
  const { darkMode } = settings;

  // Sample data - in a real app, this would come from API calls
  const kpiData = {
    active: 24,
    overdue: 5,
    completed: 42
  };

  const trendData = [
    ['Week', 'Active', 'Overdue', 'Completed'],
    ['Week 1', 20, 2, 35],
    ['Week 2', 22, 3, 38],
    ['Week 3', 24, 4, 40],
    ['Current', 24, 5, 42]
  ];

  const overloadedEmployees = [
    { name: 'Иванов А.П.', tasks: 12, overdue: 3 },
    { name: 'Петрова Е.С.', tasks: 10, overdue: 2 },
    { name: 'Сидоров В.М.', tasks: 9, overdue: 2 },
    { name: 'Кузнецова О.И.', tasks: 8, overdue: 1 },
    { name: 'Васильев Д.К.', tasks: 7, overdue: 1 }
  ];

  // Calculate "burning" status - something that needs immediate attention
  const isBurning = kpiData.overdue > 0 || overloadedEmployees.some(emp => emp.overdue > 2);

  // Colors for dark/light modes
  const bgColor = darkMode ? 'bg-gray-900' : 'bg-white';
  const textColor = darkMode ? 'text-white' : 'text-gray-900';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const tableHeaderBg = darkMode ? 'bg-gray-700' : 'bg-gray-50';
  const tableRowBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const tableRowHoverBg = darkMode ? 'bg-gray-700' : 'bg-gray-50';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <div className={`p-6 min-h-screen ${bgColor} ${textColor}`}>
      {/* Alert banner if something is "burning" */}
      {isBurning && (
        <div className={`border-l-4 border-red-500 p-4 mb-6 rounded ${darkMode ? 'bg-red-900 text-red-200' : 'bg-red-100 text-red-700'}`}>
          <div className="flex items-center">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <strong>Внимание!</strong> Есть просроченные задачи или перегруженные сотрудники
          </div>
        </div>
      )}

      <h1 className={`text-2xl font-bold mb-6 ${textColor}`}>Обзор выполнения задач</h1>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className={`p-6 rounded-lg shadow ${kpiData.overdue > 0 ? 'ring-2 ring-red-500' : ''} ${cardBg}`}>
          <h3 className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Просроченные</h3>
          <p className="text-3xl font-bold mt-2">{kpiData.overdue}</p>
          {kpiData.overdue > 0 && (
            <p className="text-sm text-red-500 mt-1">Требуют внимания</p>
          )}
        </div>
        
        <div className={`p-6 rounded-lg shadow ${cardBg}`}>
          <h3 className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Активные</h3>
          <p className="text-3xl font-bold mt-2">{kpiData.active}</p>
        </div>
        
        <div className={`p-6 rounded-lg shadow ${cardBg}`}>
          <h3 className={`text-lg font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>Завершённые</h3>
          <p className="text-3xl font-bold mt-2">{kpiData.completed}</p>
          <p className="text-sm text-green-500 mt-1">+2 с прошлой недели</p>
        </div>
      </div>

      {/* Trend Chart */}
      <div className={`p-6 rounded-lg shadow mb-8 ${cardBg}`}>
        <h2 className="text-xl font-semibold mb-4">Динамика выполнения задач по неделям</h2>
        <div className="h-64">
          <Chart
            chartType="LineChart"
            loader={<div>Загрузка графика...</div>}
            data={trendData}
            options={{
              backgroundColor: darkMode ? '#1F2937' : '#FFFFFF',
              hAxis: { 
                title: 'Неделя',
                textStyle: { color: darkMode ? '#D1D5DB' : '#6B7280' },
                titleTextStyle: { color: darkMode ? '#D1D5DB' : '#6B7280' }
              },
              vAxis: { 
                title: 'Количество задач',
                textStyle: { color: darkMode ? '#D1D5DB' : '#6B7280' },
                titleTextStyle: { color: darkMode ? '#D1D5DB' : '#6B7280' }
              },
              series: {
                0: { color: '#3B82F6' },  // Active - blue
                1: { color: '#EF4444' },  // Overdue - red
                2: { color: '#10B981' }   // Completed - green
              },
              legend: { 
                position: 'bottom',
                textStyle: { color: darkMode ? '#D1D5DB' : '#6B7280' }
              },
              chartArea: {
                backgroundColor: darkMode ? '#1F2937' : '#FFFFFF'
              }
            }}
          />
        </div>
      </div>

      {/* Overloaded Employees */}
      <div className={`p-6 rounded-lg shadow ${cardBg}`}>
        <h2 className="text-xl font-semibold mb-4">Top-5 перегруженных исполнителей</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className={tableHeaderBg}>
              <tr>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>Исполнитель</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>Всего задач</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>Просроченные</th>
                <th className={`px-6 py-3 text-left text-xs font-medium ${darkMode ? 'text-gray-300' : 'text-gray-500'} uppercase tracking-wider`}>Статус</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${borderColor}`}>
              {overloadedEmployees.map((employee, index) => (
                <tr 
                  key={index} 
                  className={`${employee.overdue > 2 ? (darkMode ? 'bg-red-900' : 'bg-red-50') : tableRowBg} hover:${tableRowHoverBg}`}
                >
                  <td className={`px-6 py-4 whitespace-nowrap font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>{employee.name}</td>
                  <td className={`px-6 py-4 whitespace-nowrap ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>{employee.tasks}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${employee.overdue > 2 ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
                      {employee.overdue}
                    </span>
                  </td>
                  <td className={`px-6 py-4 whitespace-nowrap ${darkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                    {employee.overdue > 2 ? (
                      <span className="text-red-600 font-medium">Критическая нагрузка</span>
                    ) : employee.tasks > 8 ? (
                      <span className="text-yellow-600">Высокая нагрузка</span>
                    ) : (
                      <span className="text-green-600">Нормальная нагрузка</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;