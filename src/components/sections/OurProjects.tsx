import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../../types';
import { DBourProjects } from '../../data/OurProjects';

const OurProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setTimeout(() => {
          setProjects(DBourProjects);
        }, 500);
      } catch (err) {
        setError('Ошибка загрузки проектов.');
        setProjects(DBourProjects);
      }
    };
    fetchProjects();
  }, []);

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
        Наши проекты
      </h2>
      {error && <p className="text-[var(--accent-hover)] text-center mb-4">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {projects.length > 0 ? (
          projects.map((project) => (
            <Link
              to={`/projects/${project.id}`}
              key={project.id}
              className="block bg-white p-6 rounded-lg shadow-md cursor-pointer transition-all hover:shadow-xl flex flex-col"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-semibold text-[var(--accent-color)] font-orbitron flex items-center">
                  <span className="mr-2 text-2xl">{project.icon}</span>
                  {project.title}
                </h3>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}
                >
                  {project.status === 'completed' ? 'Готов' : 'В разработке'}
                </span>
              </div>

              <p className="mt-2 text-[--neutral-darkgray] line-clamp-2">{project.short_description}</p>
              <p className="mt-2 text-sm text-gray-500">Команда: {project.team_name}</p>

              <div className="mt-4 pt-4 border-t border-gray-200 space-y-3">
                <p className="text-sm text-gray-700">{project.description}</p>

                <div>
                  <strong className="block mb-1 text-gray-800">Технологии:</strong>
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <li
                        key={idx}
                        className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full"
                      >
                        {tech.name}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <strong className="block mb-1 text-gray-800">Участники:</strong>
                  <ul className="flex flex-wrap items-center gap-2">
                    {project.team_members.map((member, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        {member.avatar ? (
                          <img
                            src={member.avatar.trim()}
                            alt={member.name}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                        ) : (
                          <span className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-medium text-xs">
                            {member.name.charAt(0)}
                          </span>
                        )}
                        <span className="text-sm text-gray-700">
                          <span className="font-medium">{member.name}</span>{' '}
                          <span className="text-xs text-gray-500">({member.role})</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-[--neutral-darkgray] text-center col-span-2">Нет доступных проектов.</p>
        )}
      </div>
    </section>
  );
};

export default OurProjects;
