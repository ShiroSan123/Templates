import React, { useState } from 'react';

// Моковые данные
const mockProjects = [
  {
    id: 1,
    user_id: 123,
    title: 'Сайт компании',
    short_description: 'Корпоративный сайт для IT-стартапа.',
    description:
      'Современный адаптивный сайт с интеграцией CRM и аналитикой. Поддерживает несколько языков и имеет удобную систему управления контентом.',
    status: 'completed' as const,
    created_at: '2025-01-15T09:30:00Z',
    team_name: 'Frontend Team A',
    team_members: [
      { name: 'Александр Иванов', role: 'Frontend', avatar: 'https://i.pravatar.cc/150?u=alex' },
      { name: 'Мария Петрова', role: 'UI/UX', avatar: undefined },
      { name: 'Дмитрий Смирнов', role: 'QA', avatar: ' https://i.pravatar.cc/150?u=dima' },
    ],
    technologies: [
      {
        name: 'React',
        icon: '/icons/react.svg',
        link: ' https://react.dev ',
      },
      {
        name: 'TypeScript',
        icon: '/icons/typescript.svg',
        link: 'https://www.typescriptlang.org ',
      },
      {
        name: 'TailwindCSS',
        icon: '/icons/tailwindcss.svg',
        link: 'https://tailwindcss.com ',
      },
    ],
    icon: '🌐',
    previewImage: 'https://via.placeholder.com/800x400?text=Project+Preview',
    features: [
      'Адаптивный дизайн',
      'Интеграция с CRM',
      'Поддержка нескольких языков',
      'CMS для редактирования контента',
    ],
    results: {
      users: '10,000+',
      languages: '5',
      uptime: '99.9%',
      feedback: 'Высокая удовлетворённость клиентов',
    },
  },
];

const ProjectDetailPage: React.FC = () => {
  const [project] = useState(mockProjects[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'technologies' | 'team' | 'results'>('overview');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800">
      {/* Навигация */}
      <nav className="p-6 flex items-center justify-between max-w-7xl mx-auto">
        <button
          onClick={() => window.history.back()}
          className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1"
        >
          ← Назад к проектам
        </button>
        <a
          href=" https://github.com/example/project "
          target="_blank"
          rel="noopener noreferrer"
          className="bg-black text-white px-4 py-2 rounded-md text-sm hover:bg-gray-800 transition"
        >
          Посмотреть на GitHub
        </a>
      </nav>

      {/* Основной блок */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        {/* Заголовок + статус */}
        <section className="bg-white shadow-lg rounded-xl p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
            <span className="text-4xl">{project.icon}</span>
            <h1 className="text-2xl sm:text-3xl font-bold">{project.title}</h1>
            <span
              className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
                project.status === 'completed'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {project.status === 'completed' ? 'Завершён' : 'В процессе'}
            </span>
          </div>
        </section>

        {/* Табы */}
        <div className="mb-6 border-b border-gray-200">
          <ul className="flex flex-wrap -mb-px text-sm font-medium text-center">
            <li className="mr-2">
              <button
                onClick={() => setActiveTab('overview')}
                className={`inline-block p-4 rounded-t-lg ${
                  activeTab === 'overview'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-600 hover:border-gray-300'
                }`}
              >
                Обзор
              </button>
            </li>
            <li className="mr-2">
              <button
                onClick={() => setActiveTab('technologies')}
                className={`inline-block p-4 rounded-t-lg ${
                  activeTab === 'technologies'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-600 hover:border-gray-300'
                }`}
              >
                Технологии
              </button>
            </li>
            <li className="mr-2">
              <button
                onClick={() => setActiveTab('team')}
                className={`inline-block p-4 rounded-t-lg ${
                  activeTab === 'team'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-600 hover:border-gray-300'
                }`}
              >
                Команда
              </button>
            </li>
            <li className="mr-2">
              <button
                onClick={() => setActiveTab('results')}
                className={`inline-block p-4 rounded-t-lg ${
                  activeTab === 'results'
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-600 hover:border-gray-300'
                }`}
              >
                Результаты
              </button>
            </li>
          </ul>
        </div>

        {/* Контент табов */}
        <section className="bg-white shadow-lg rounded-xl p-6">
          {activeTab === 'overview' && (
            <>
              <h2 className="text-xl font-semibold mb-4">Описание проекта</h2>
              <p className="text-gray-700 mb-4">{project.description}</p>
              <img
                src={project.previewImage}
                alt="Превью проекта"
                className="w-full h-auto rounded-lg shadow-md mt-4"
              />
            </>
          )}

          {activeTab === 'technologies' && (
            <>
              <h2 className="text-xl font-semibold mb-4">Используемые технологии</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {project.technologies.map((tech, index) => (
                  <a
                    key={index}
                    href={tech.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center p-4 border rounded-lg hover:shadow-md transition"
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
              <p className="text-gray-600 mb-4">{project.team_name}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {project.team_members.map((member, index) => (
                  <div key={index} className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg">
                    <img
                      src={member.avatar || 'https://i.pravatar.cc/150?u=default'}
                      alt={member.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-sm sm:text-base">{member.name}</p>
                      <p className="text-xs text-gray-500">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'results' && (
            <>
              <h2 className="text-xl font-semibold mb-4">Результаты проекта</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold">Пользователи</h3>
                  <p className="text-2xl font-bold">{project.results.users}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold">Языки</h3>
                  <p className="text-2xl font-bold">{project.results.languages}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold">Время работы</h3>
                  <p className="text-2xl font-bold">{project.results.uptime}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold">Отзывы</h3>
                  <p className="text-sm">{project.results.feedback}</p>
                </div>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
};

export default ProjectDetailPage;