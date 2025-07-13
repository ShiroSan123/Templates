import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DBourProjects } from '../data/OurProjects';
import { useAppContext } from '@/app/AppContext';
// types
import type { Project } from '../shared/types';

const LoryDetailedProject: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'technologies' | 'team' | 'results'>('overview');
  const { settings } = useAppContext();

  useEffect(() => {
    if (!id) return;
    const foundProject = DBourProjects.find((p) => p.id === Number(id)) || null;
    setProject(foundProject);
  }, [id]);

  if (!project) {
    return (
      <div className={`min-h-screen flex flex-col items-center justify-center ${settings.darkMode ? 'bg-gray-900 text-gray-200' : 'text-gray-600'}`}>
        <p>Проект не найден</p>
        <button
          onClick={() => navigate('/projects')}
          className={`mt-4 ${settings.darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:underline'}`}
        >
          Вернуться к проектам
        </button>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${settings.darkMode ? 'bg-gray-900 text-gray-200' : 'text-gray-800'}`}>
      <nav className={`p-6 flex items-center justify-between max-w-7xl mx-auto ${settings.darkMode ? 'bg-gray-00' : ''}`}>
        <button
          onClick={() => navigate('/projects')}
          className={`flex items-center gap-1 font-medium ${settings.darkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-800'}`}
        >
          ← Назад к проектам
        </button>
        <a
          href="https://github.com/example/project"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition"
        >
          Посмотреть на GitHub
        </a>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <section className={`shadow-lg rounded-xl p-6 mb-8 ${settings.darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <span className="text-4xl">{project.icon}</span>
            <h1 className="text-2xl sm:text-3xl font-bold">{project.title}</h1>
            <span
              className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
                project.status === 'completed'
                  ? settings.darkMode 
                    ? 'bg-green-900 text-green-200' 
                    : 'bg-green-100 text-green-800'
                  : settings.darkMode 
                    ? 'bg-yellow-900 text-yellow-200' 
                    : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {project.status === 'completed' ? 'Завершён' : 'В процессе'}
            </span>
          </div>
        </section>

        <div className={`mb-6 border-b ${settings.darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
          <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
            {[
              { key: 'overview', label: 'Обзор' },
              { key: 'technologies', label: 'Технологии' },
              { key: 'team', label: 'Команда' },
              { key: 'results', label: 'Результаты' },
            ].map((tab) => (
              <li className="mr-2" key={tab.key}>
                <button
                  onClick={() => setActiveTab(tab.key as typeof activeTab)}
                  className={`inline-block p-4 rounded-t-lg ${
                    activeTab === tab.key
                      ? settings.darkMode 
                        ? 'text-blue-400 border-blue-400' 
                        : 'text-blue-600 border-blue-600'
                      : settings.darkMode 
                        ? 'text-gray-400 hover:text-gray-300 hover:border-gray-300' 
                        : 'text-gray-500 hover:text-gray-600 hover:border-gray-300'
                  } ${activeTab === tab.key ? 'border-b-2' : ''}`}
                >
                  {tab.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <section className={`shadow-lg rounded-xl p-6 ${settings.darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          {activeTab === 'overview' && (
            <>
              <h2 className="text-xl font-semibold mb-4">Описание проекта</h2>
              <p className={`mb-4 ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>{project.description}</p>
              {project.previewImage && (
                <img
                  src={project.previewImage}
                  alt="Превью проекта"
                  className="w-full h-auto rounded-lg shadow-md mt-4"
                />
              )}
              {project.features && project.features.length > 0 && (
                <ul className={`mt-4 list-disc list-inside ${settings.darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  {project.features.map((feat, idx) => (
                    <li key={idx}>{feat}</li>
                  ))}
                </ul>
              )}
            </>
          )}

          {activeTab === 'technologies' && (
            <>
              <h2 className="text-xl font-semibold mb-4">Используемые технологии</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {project.technologies.map((tech, index) => (
                  <a
                    key={index}
                    href={tech.link.trim()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex flex-col items-center p-4 border rounded-lg hover:shadow-md transition ${
                      settings.darkMode 
                        ? 'border-gray-700 hover:bg-gray-700' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      className="w-12 h-12 object-contain"
                    />
                    <span className="mt-2 font-medium">{tech.name}</span>
                  </a>
                ))}
              </div>
            </>
          )}

          {activeTab === 'team' && (
            <>
              <h2 className="text-xl font-semibold mb-4">Участники команды</h2>
              <p className={`mb-4 ${settings.darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{project.team_name}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {project.team_members.map((member, index) => (
                  <div 
                    key={index} 
                    className={`flex items-center gap-4 p-3 rounded-lg ${
                      settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'
                    }`}
                  >
                    <img
                      src={member.avatar?.trim() || 'https://i.pravatar.cc/150?u=default'}
                      alt={member.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm sm:text-base">{member.name}</p>
                      <p className={`text-xs ${settings.darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'results' && project.results && (
            <>
              <h2 className="text-xl font-semibold mb-4">Результаты проекта</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(project.results).map(([key, value]) => (
                  <div 
                    key={key} 
                    className={`p-4 rounded-lg ${
                      settings.darkMode ? 'bg-gray-700' : 'bg-gray-50'
                    }`}
                  >
                    <h3 className={`text-lg font-semibold capitalize ${
                      settings.darkMode ? 'text-gray-200' : 'text-gray-800'
                    }`}>{key}</h3>
                    <p className="text-2xl font-bold">{value}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default LoryDetailedProject;