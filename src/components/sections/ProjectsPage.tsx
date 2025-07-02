import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { employers } from '../../data/companies';
import { getStatusColor } from '../../utils/getStatusColor';

const ProjectsPage: React.FC = () => {
  const { companyId } = useParams<{ companyId: string }>();
  const employer = employers.find(e => e.id === Number(companyId));

  if (!employer) return <div className="p-6">Компания не найдена</div>;

  return (
    <div className="max-w-4xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Проекты компании {employer.name}</h1>
      {employer.projects.map(project => (
        <div key={project.id} className="bg-white shadow rounded p-4 mb-4">
          <h2 className="text-xl font-semibold">{project.name}</h2>
          <p className="text-gray-600">{project.description}</p>
          <div className="mt-2">
            {project.technologies.map((tech, i) => (
              <span key={i} className="inline-block bg-gray-100 text-gray-800 px-2 py-1 rounded mr-2 text-xs">{tech}</span>
            ))}
          </div>
          <Link
            to={`/companies/${employer.id}/projects/${project.id}`}
            className="text-blue-600 hover:underline mt-2 inline-block"
          >
            Подробнее
          </Link>
          <div className={`mt-2 inline-block px-2 py-1 rounded text-xs ${getStatusColor(project.status)}`}>
            {project.status}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectsPage;
