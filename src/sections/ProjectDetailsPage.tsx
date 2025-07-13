import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '@/app/AppContext';

interface Project {
  id: number;
  companyId: number;
  companyName: string;
  companyLogo: string;
  name: string;
  description: string;
  technologies: string[];
  status: 'active' | 'completed' | 'planned';
  startDate: string;
}

const ProjectsDetailedPage: React.FC = () => {
  const { settings: { darkMode } } = useAppContext();

  // Данные проектов (удален третий проект)
  const projects: Project[] = [
    {
      id: 101,
      companyId: 1,
      companyName: 'TechSolutions Inc.',
      companyLogo: '/images/employers/techsolutions.png',
      name: 'Облачная CRM система',
      description: 'Разработка комплексной CRM системы для управления клиентской базой',
      technologies: ['React', 'Node.js', 'MongoDB', 'AWS', 'Redis'],
      status: 'active',
      startDate: '2022-03-15'
    },
    {
      id: 102,
      companyId: 1,
      companyName: 'TechSolutions Inc.',
      companyLogo: '/images/employers/techsolutions.png',
      name: 'Аналитическая платформа',
      description: 'Система для анализа больших данных и бизнес-показателей',
      technologies: ['Python', 'Apache Spark', 'Kafka', 'React', 'D3.js'],
      status: 'completed',
      startDate: '2021-06-10'
    }
  ];

  const getStatusColor = (status: string) => {
    if (darkMode) {
      switch (status) {
        case 'active': return 'bg-green-900 text-green-200';
        case 'completed': return 'bg-blue-900 text-blue-200';
        case 'planned': return 'bg-yellow-900 text-yellow-200';
        default: return 'bg-gray-700 text-gray-200';
      }
    } else {
      switch (status) {
        case 'active': return 'bg-green-100 text-green-800';
        case 'completed': return 'bg-blue-100 text-blue-800';
        case 'planned': return 'bg-yellow-100 text-yellow-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    }
  };

  // Общие классы для темной/светлой темы
  const themeClasses = {
    bg: darkMode ? 'bg-gray-900' : 'bg-gray-50',
    text: darkMode ? 'text-gray-100' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-300' : 'text-gray-600',
    card: darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200',
    badge: darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800',
    border: darkMode ? 'border-gray-600' : 'border-gray-200'
  };

  return (
    <div className={`min-h-screen ${themeClasses.bg} ${themeClasses.text} py-8 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className={`text-3xl font-bold mb-2 ${themeClasses.text}`}>
            Наши проекты
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${themeClasses.textSecondary}`}>
            Проекты, которые мы разрабатываем в сотрудничестве с компаниями-партнерами
          </p>
        </div>

        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className={`rounded-xl shadow-md overflow-hidden border ${themeClasses.card}`}
            >
              <div className="p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                  <div className="flex-shrink-0">
                    <img
                      src={project.companyLogo}
                      alt={`Логотип ${project.companyName}`}
                      className={`w-24 h-24 object-contain rounded-lg p-2 ${themeClasses.border}`}
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <h2 className={`text-2xl font-bold mb-1 ${themeClasses.text}`}>
                          {project.name}
                        </h2>
                        <p className={themeClasses.textSecondary}>
                          {project.companyName}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-3 sm:gap-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}
                        >
                          {project.status === 'active' && 'Активный'}
                          {project.status === 'completed' && 'Завершен'}
                          {project.status === 'planned' && 'Запланирован'}
                        </span>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${themeClasses.badge}`}>
                          ID: {project.id}
                        </span>
                      </div>
                    </div>
                    <p className={`mt-2 ${themeClasses.textSecondary}`}>
                      {project.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.slice(0, 4).map((tech, index) => (
                        <span
                          key={index}
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${themeClasses.badge}`}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${themeClasses.badge}`}>
                          +{project.technologies.length - 4} ещё
                        </span>
                      )}
                    </div>

                    <div className="mt-6">
                      <Link
                        to={`/companies/${project.companyId}/projects/${project.id}`}
                        className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                      >
                        Подробнее о проекте
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsDetailedPage;