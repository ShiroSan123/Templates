import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { employers } from '../../data/companies';

const ProjectsPage: React.FC = () => {
  const { companySlug } = useParams<{ companySlug: string }>();

  const company = employers.find(emp => emp.slug === companySlug);

  if (!company) {
    return <p className="text-center mt-20 text-gray-600">Компания не найдена</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Проекты {company.name}</h1>
      {company.projects.length === 0 ? (
        <p>Нет проектов для этой компании.</p>
      ) : (
        company.projects.map((project) => (
          <div key={project.id} className="bg-white shadow rounded-lg p-4 mb-4">
            <h2 className="text-xl font-bold">{project.name}</h2>
            <p className="text-gray-600">{project.description}</p>
            <Link
              to={`/companies/${company.slug}/projects/${project.id}`}
              className="inline-block mt-2 text-blue-600 hover:underline"
            >
              Подробнее
            </Link>
          </div>
        ))
      )}
    </div>
  );
};

export default ProjectsPage;
