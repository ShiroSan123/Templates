import React, { useEffect, useState } from 'react';

const OurStack: React.FC<{ tags?: string[] }> = ({ tags = [] }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const className = tags.includes('glass')
    ? 'bg-glass'
    : tags.includes('gradient')
    ? 'bg-gradient'
    : 'bg-solid';

  const stackCategories = [
    {
      title: 'Frontend',
      technologies: [
        {
          name: 'React',
          icon: '/icons/react.svg',
          description: 'Библиотека для UI.',
          link: 'https://reactjs.org ',
        },
        {
          name: 'TypeScript',
          icon: '/icons/typescript.svg',
          description: 'Типизация JS.',
          link: 'https://www.typescriptlang.org ',
        },
        {
          name: 'Tailwind CSS',
          icon: '/icons/tailwindcss.svg',
          description: 'CSS-фреймворк.',
          link: 'https://tailwindcss.com ',
        },
        {
          name: 'Next.js',
          icon: '/icons/nextjs.svg',
          description: 'SSR/SSG фреймворк.',
          link: 'https://nextjs.org ',
        },
        {
          name: 'Redux',
          icon: '/icons/redux.svg',
          description: 'Управление состоянием.',
          link: 'https://redux.js.org ',
        },
        {
          name: 'Vite',
          icon: '/icons/vite.svg',
          description: 'Быстрая сборка.',
          link: 'https://vitejs.dev ',
        },
        {
          name: 'JavaScript',
          icon: '/icons/javascript.svg',
          description: 'Язык веба.',
          link: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript ',
        },
        {
          name: 'ESLint',
          icon: '/icons/eslint.svg',
          description: 'Проверка кода.',
          link: 'https://eslint.org ',
        },
      ],
    },
    {
      title: 'Backend',
      technologies: [
        {
          name: 'Node.js',
          icon: '/icons/nodejs.svg',
          description: 'JS на сервере.',
          link: 'https://nodejs.org ',
        },
        {
          name: 'Express',
          icon: '/icons/express.svg',
          description: 'Минималистичный фреймворк.',
          link: 'https://expressjs.com ',
        },
        {
          name: 'NestJS',
          icon: '/icons/nestjs.svg',
          description: 'Фреймворк с архитектурой.',
          link: 'https://nestjs.com ',
        },
        {
          name: 'PostgreSQL',
          icon: '/icons/postgresql.svg',
          description: 'Реляционная БД.',
          link: 'https://www.postgresql.org ',
        },
        {
          name: 'MongoDB',
          icon: '/icons/mongodb.svg',
          description: 'NoSQL документы.',
          link: 'https://www.mongodb.com ',
        },
      ],
    },
    {
      title: 'DevOps & Tools',
      technologies: [
        {
          name: 'Docker',
          icon: '/icons/docker.svg',
          description: 'Контейнеры приложений.',
          link: 'https://www.docker.com ',
        },
        {
          name: 'GitHub Actions',
          icon: '/icons/github-actions.svg',
          description: 'Автоматизация CI/CD.',
          link: 'https://github.com/features/actions ',
        },
        {
          name: 'AWS',
          icon: '/icons/aws.svg',
          description: 'Облачная платформа.',
          link: 'https://aws.amazon.com ',
        },
        {
          name: 'NGINX',
          icon: '/icons/nginx.svg',
          description: 'Веб-сервер и прокси.',
          link: 'https://nginx.org ',
        },
        {
          name: 'Git',
          icon: '/icons/git.svg',
          description: 'Контроль версий.',
          link: 'https://git-scm.com ',
        },
      ],
    },
    {
      title: 'Design & Management',
      technologies: [
        {
          name: 'Figma',
          icon: '/icons/figma.svg',
          description: 'Инструмент дизайна.',
          link: 'https://figma.com ',
        },
        {
          name: 'Jira',
          icon: '/icons/jira.svg',
          description: 'Управление задачами.',
          link: 'https://atlassian.com/software/jira ',
        },
        {
          name: 'Tools',
          icon: '/icons/tools.svg',
          description: 'Вспомогательные инструменты.',
          link: '#',
        },
      ],
    },
  ];

  return (
    <section
      className={`py-16 sm:py-24 ${className} opacity-0 transition-all duration-1000 transform translate-y-8 ${
        isVisible ? 'opacity-100 translate-y-0' : ''
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-5xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-8 animate-fade-in-up">
          Наш стэк
        </h2>
        <p className="text-center text-[--neutral-darkgray] mb-12 text-base sm:text-lg animate-fade-in-up"
           style={{ animationDelay: '0.2s' }}>
          Мы используем современные технологии для создания качественных решений.
        </p>

        <div className="space-y-12">
          {stackCategories.map((category, index) => (
            <div
              key={index}
              className="border-t border-[--neutral-gray] pt-8 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <h3 className="text-xl sm:text-3xl font-semibold text-[var(--accent-color)] mb-6">
                {category.title}
              </h3>

              {/* Грид с увеличенными карточками */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-items-center">
                {category.technologies.map((tech, idx) => (
                  <a
                    href={tech.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={idx}
                    className="flex flex-col items-center justify-center text-center w-full max-w-[160px] p-4 group relative hover:scale-105 transition-transform duration-200"
                  >
                    <img
                      src={tech.icon}
                      alt={tech.name}
                      width={40}
                      height={40}
                      className="text-[var(--accent-color)] hover:brightness-125 transition-all duration-300"
                    />
                    <span className="mt-3 text-sm sm:text-base text-[--neutral-darkgray]">
                      {tech.name}
                    </span>

                    {/* Tooltip */}
                    <div className="absolute bottom-full mb-2 hidden group-hover:flex flex-col items-center left-1/2 -translate-x-1/2 z-10">
                      <span className="relative z-10 p-3 bg-white dark:bg-[--dark-bg] text-[--text-main] text-sm rounded-md shadow-lg min-w-[160px] max-w-xs whitespace-normal text-center leading-tight transition-opacity duration-200 ease-in-out">
                        {tech.description}
                        <span className="absolute top-full left-1/2 transform -translate-x-1/2 w-3 h-3 bg-white dark:bg-[--dark-bg] rotate-45"></span>
                      </span>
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