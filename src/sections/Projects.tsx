import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { employers } from '../data/companies';
import { useAppContext } from '@/app/AppContext';

const ProjectsPage: React.FC = () => {
  const { companyName } = useParams<{ companyName: string }>();
  const { settings: { darkMode } } = useAppContext();

  const company = employers.find(
    (emp) => emp.name.replace(/\s+/g, '') === companyName
  );

  // Цветовые классы для темной и светлой темы
  const themeClasses = {
    bg: darkMode ? 'bg-gray-900' : 'bg-gray-50',
    text: darkMode ? 'text-gray-100' : 'text-gray-900',
    textSecondary: darkMode ? 'text-gray-300' : 'text-gray-600',
    card: darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200',
    badge: darkMode ? 'bg-gray-700 text-gray-200' : 'bg-gray-100 text-gray-800',
    border: darkMode ? 'border-gray-600' : 'border-gray-200'
  };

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

  if (!company) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${themeClasses.bg}`}>
        <p className={`text-xl ${themeClasses.textSecondary}`}>Компания не найдена</p>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${themeClasses.bg} ${themeClasses.text} py-8 px-4 sm:px-6 lg:px-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className={`text-3xl font-bold mb-2 ${themeClasses.text}`}>
            Проекты {company.name}
          </h1>
          <p className={`text-lg max-w-3xl mx-auto ${themeClasses.textSecondary}`}>
            Проекты, которые мы разрабатываем в сотрудничестве с {company.name}
          </p>
        </div>

        {company.projects.length === 0 ? (
          <p className={`text-center ${themeClasses.textSecondary}`}>
            Нет проектов для этой компании.
          </p>
        ) : (
          <div className="space-y-6">
            {company.projects.map((project) => (
              <div
                key={project.id}
                className={`rounded-xl shadow-md overflow-hidden border ${themeClasses.card}`}
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="flex-shrink-0">
                      <img
                        src={company.logo}
                        alt={`Логотип ${company.name}`}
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
                            {company.name}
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
                          to={`/companies/${company.name.replace(/\s+/g, '')}/projects/${project.id}`}
                          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 transition-colors"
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
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;