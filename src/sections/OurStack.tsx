import React, { useEffect, useState } from 'react';
import { useAppContext } from '@/app/AppContext';

interface Technology {
  name: string;
  icon: string;
  darkIcon?: string;
  description: string;
  link: string;
}

interface StackCategory {
  title: string;
  technologies: Technology[];
}

interface OurStackProps {
  tags?: string[];
}

const OurStack: React.FC<OurStackProps> = ({ tags = [] }) => {
  const [isVisible, setIsVisible] = useState(false);
  const { settings } = useAppContext();
  const { darkMode } = settings;

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Определяем классы фона в зависимости от темы и тегов
  const getBackgroundClass = () => {
    if (tags.includes('glass')) {
      return darkMode 
        ? 'bg-gray-900/80 backdrop-blur-md border border-gray-700/50' 
        : 'bg-white/80 backdrop-blur-md border border-gray-200';
    }
    if (tags.includes('gradient')) {
      return darkMode
        ? 'bg-gradient-to-br from-gray-900 to-gray-800'
        : 'bg-gradient-to-br from-blue-50 to-gray-100';
    }
    return darkMode
      ? 'bg-gray-900'
      : 'bg-white';
  };

  const stackCategories: StackCategory[] = [
    {
      title: 'Frontend',
      technologies: [
        {
          name: 'React',
          icon: '/icons/react.svg',
          darkIcon: '/icons/react-light.svg',
          description: 'Библиотека для создания пользовательских интерфейсов.',
          link: 'https://reactjs.org',
        },
        {
          name: 'TypeScript',
          icon: '/icons/typescript.svg',
          darkIcon: '/icons/typescript-light.svg',
          description: 'Статическая типизация для JavaScript.',
          link: 'https://www.typescriptlang.org',
        },
        {
          name: 'Tailwind CSS',
          icon: '/icons/tailwindcss.svg',
          darkIcon: '/icons/tailwindcss-light.svg',
          description: 'Утилитарный CSS-фреймворк для быстрой разработки.',
          link: 'https://tailwindcss.com',
        },
        {
          name: 'Next.js',
          icon: '/icons/nextjs.svg',
          darkIcon: '/icons/nextjs-light.svg',
          description: 'Фреймворк для серверного рендеринга React-приложений.',
          link: 'https://nextjs.org',
        },
        {
          name: 'Vite',
          icon: '/icons/vite.svg',
          darkIcon: '/icons/vite-light.svg',
          description: 'Быстрый инструмент для сборки фронтенд-приложений.',
          link: 'https://vitejs.dev',
        },
        {
          name: 'JavaScript',
          icon: '/icons/javascript.svg',
          darkIcon: '/icons/javascript-light.svg',
          description: 'Основной язык программирования для веб-разработки.',
          link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
        },
        {
          name: 'ESLint',
          icon: '/icons/eslint.svg',
          darkIcon: '/icons/eslint-light.svg',
          description: 'Инструмент для проверки качества JavaScript-кода.',
          link: 'https://eslint.org',
        },
      ],
    },
    {
      title: 'Backend',
      technologies: [
        {
          name: 'Node.js',
          icon: '/icons/nodejs.svg',
          darkIcon: '/icons/nodejs-light.svg',
          description: 'Среда выполнения JavaScript на сервере.',
          link: 'https://nodejs.org',
        },
        {
          name: 'Express',
          icon: '/icons/express.svg',
          darkIcon: '/icons/express-light.svg',
          description: 'Минималистичный фреймворк для веб-приложений.',
          link: 'https://expressjs.com',
        },
        {
          name: 'NestJS',
          icon: '/icons/nestjs.svg',
          darkIcon: '/icons/nestjs-light.svg',
          description: 'Прогрессивный Node.js фреймворк для серверных приложений.',
          link: 'https://nestjs.com',
        },
        {
          name: 'PostgreSQL',
          icon: '/icons/postgresql.svg',
          darkIcon: '/icons/postgresql-light.svg',
          description: 'Мощная реляционная база данных с открытым исходным кодом.',
          link: 'https://www.postgresql.org',
        },
        {
          name: 'MongoDB',
          icon: '/icons/mongodb.svg',
          darkIcon: '/icons/mongodb-light.svg',
          description: 'Документоориентированная NoSQL база данных.',
          link: 'https://www.mongodb.com',
        },
      ],
    },
    {
      title: 'DevOps & Tools',
      technologies: [
        {
          name: 'Docker',
          icon: '/icons/docker.svg',
          darkIcon: '/icons/docker-light.svg',
          description: 'Платформа для контейнеризации приложений.',
          link: 'https://www.docker.com',
        },
        {
          name: 'GitHub Actions',
          icon: '/icons/github-actions.svg',
          darkIcon: '/icons/github-actions-light.svg',
          description: 'Сервис для автоматизации CI/CD процессов.',
          link: 'https://github.com/features/actions',
        },
        {
          name: 'NGINX',
          icon: '/icons/nginx.svg',
          darkIcon: '/icons/nginx-light.svg',
          description: 'Высокопроизводительный веб-сервер и обратный прокси.',
          link: 'https://nginx.org',
        },
        {
          name: 'Git',
          icon: '/icons/git.svg',
          darkIcon: '/icons/git-light.svg',
          description: 'Распределённая система контроля версий.',
          link: 'https://git-scm.com',
        },
      ],
    },
    {
      title: 'Design & Management',
      technologies: [
        {
          name: 'Figma',
          icon: '/icons/figma.svg',
          darkIcon: '/icons/figma-light.svg',
          description: 'Инструмент для совместной работы над дизайном.',
          link: 'https://figma.com',
        },
        {
          name: 'Jira',
          icon: '/icons/jira.svg',
          darkIcon: '/icons/jira-light.svg',
          description: 'Система для управления проектами и задачами.',
          link: 'https://atlassian.com/software/jira',
        },
        {
          name: 'Notion',
          icon: '/icons/notion.svg',
          darkIcon: '/icons/notion-light.svg',
          description: 'Универсальный инструмент для организации работы.',
          link: 'https://notion.so',
        },
      ],
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 ${getBackgroundClass()} opacity-0 transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100' : 'translate-y-8'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-3xl sm:text-5xl font-bold font-orbitron text-center ${
          darkMode ? 'text-blue-400' : 'text-blue-600'
        } mb-8 animate-fade-in-up`}>
          Наш стэк технологий
        </h2>
        
        <p className={`text-center ${
          darkMode ? 'text-gray-300' : 'text-gray-600'
        } mb-12 text-lg sm:text-xl max-w-3xl mx-auto animate-fade-in-up`}
           style={{ animationDelay: '0.2s' }}>
          Мы используем современные инструменты и технологии для создания надежных и масштабируемых решений.
        </p>

        <div className="space-y-12">
          {stackCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className={`border-t ${
                darkMode ? 'border-gray-700' : 'border-gray-200'
              } pt-8 animate-fade-in-up`}
              style={{ animationDelay: `${0.1 + categoryIndex * 0.15}s` }}
            >
              <h3 className={`text-xl sm:text-2xl font-semibold ${
                darkMode ? 'text-blue-400' : 'text-blue-600'
              } mb-6`}>
                {category.title}
              </h3>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                {category.technologies.map((tech, techIndex) => (
                  <a
                    href={tech.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={techIndex}
                    className={`flex flex-col items-center justify-center text-center w-full p-4 sm:p-5 rounded-lg group transition-all duration-200 ${
                      darkMode 
                        ? 'hover:bg-gray-800/50 hover:shadow-lg hover:shadow-blue-500/10' 
                        : 'hover:bg-blue-50/50 hover:shadow-md'
                    }`}
                  >
                    <div className="relative w-12 h-12 sm:w-14 sm:h-14 mb-3 flex items-center justify-center">
                      <img
                        src={darkMode && tech.darkIcon ? tech.darkIcon : tech.icon}
                        alt={tech.name}
                        width={40}
                        height={40}
                        className={`w-full h-full object-contain ${
                          darkMode ? 'opacity-90' : 'opacity-80'
                        } group-hover:opacity-100 transition-opacity`}
                      />
                    </div>
                    
                    <span className={`text-sm sm:text-base font-medium ${
                      darkMode ? 'text-gray-200' : 'text-gray-700'
                    }`}>
                      {tech.name}
                    </span>

                    {/* Tooltip with description */}
                    <div className="absolute bottom-full mb-3 hidden group-hover:block z-10 min-w-[180px] max-w-[220px]">
                      <div className={`relative px-3 py-2 text-sm rounded-md shadow-lg ${
                        darkMode 
                          ? 'bg-gray-800 text-gray-100 border border-gray-700' 
                          : 'bg-white text-gray-800 border border-gray-200'
                      }`}>
                        {tech.description}
                        <div className={`absolute top-full left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rotate-45 ${
                          darkMode ? 'bg-gray-800 border-r border-b border-gray-700' : 'bg-white border-r border-b border-gray-200'
                        }`}></div>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurStack;