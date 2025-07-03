import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { employers } from '../../data/companies';

const ProjectsPage: React.FC = () => {
  const { companyName } = useParams<{ companyName: string }>();

  const company = employers.find(
    (emp) => emp.name.replace(/\s+/g, '') === companyName
  );

  if (!company) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Компания не найдена</p>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-blue-100 text-blue-800';
      case 'planned':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Проекты {company.name}
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Проекты, которые мы разрабатываем в сотрудничестве с {company.name}
          </p>
        </div>

        {company.projects.length === 0 ? (
          <p className="text-center text-gray-600">Нет проектов для этой компании.</p>
        ) : (
          <div className="space-y-6">
            {company.projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200"
              >
                <div className="p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <div className="flex-shrink-0">
                      <img
                        src={company.logo}
                        alt={`Логотип ${company.name}`}
                        className="w-24 h-24 object-contain border border-gray-200 rounded-lg p-2"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                          <h2 className="text-2xl font-bold text-gray-800 mb-1">
                            {project.name}
                          </h2>
                          <p className="text-gray-600">{company.name}</p>
                        </div>
                        <div className="flex flex-wrap gap-3 sm:gap-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                              project.status
                            )}`}
                          >
                            {project.status === 'active' && 'Активный'}
                            {project.status === 'completed' && 'Завершен'}
                            {project.status === 'planned' && 'Запланирован'}
                          </span>
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                            ID: {project.id}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 mt-2">{project.description}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {project.technologies.slice(0, 4).map((tech, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 4 && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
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
