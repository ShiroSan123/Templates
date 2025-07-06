import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


// Типы для состояния пагинации и слайдера
import type { Project } from '../shared/types';
import type { TeamMember } from '../shared/types';
import type { ProjectStatus } from '../shared/types';
import { DBourProjects } from '../data/OurProjects';

const OurProjectsMainPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState('');

  // Моковые данные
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

  // Инициализируем слайдер после рендера проектов
  useEffect(() => {
    if (projects.length > 0) {
      const timer = setTimeout(() => {
        initSlider();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [projects]);

  // --- Slider Logic in JS/TSX ---
  let currentIndex = 0;
  let sliderInitialized = false;
  let autoSlideInterval: NodeJS.Timeout | null = null;

  const updateSlider = () => {
    const slider = document.getElementById('project-slider');
    const container = document.getElementById('project-slider-container');
    const pagination = document.querySelector('.pagination');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    if (!slider || !container) return;

    const itemsToShow = window.innerWidth < 768 ? 1 : 2;
    const totalItems = projects.length;
    const itemWidth = 100 / itemsToShow;
    const offset = -currentIndex * itemWidth;

    slider.style.transform = `translateX(${offset}%)`;

    // Скрытие кнопок
    if (nextBtn) nextBtn.style.display = currentIndex >= totalItems - itemsToShow ? 'none' : 'block';
    if (prevBtn) prevBtn.style.display = currentIndex <= 0 ? 'none' : 'block';

    // Обновление пагинации
    if (pagination) {
      const dots = pagination.querySelectorAll('li');
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    }
  };

  const goToPrev = () => {
    const totalItems = projects.length;
    const itemsToShow = window.innerWidth < 768 ? 1 : 2;
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  };

  const goToNext = () => {
    const totalItems = projects.length;
    const itemsToShow = window.innerWidth < 768 ? 1 : 2;
    if (currentIndex < totalItems - itemsToShow) {
      currentIndex++;
      updateSlider();
    }
  };

  const createPagination = () => {
    const paginationContainer = document.createElement('ul');
    paginationContainer.className = 'pagination flex justify-center mt-4 space-x-2';

    const totalDots = Math.max(1, projects.length - (window.innerWidth < 768 ? 1 : 2) + 1);

    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement('li');
      dot.className = 'w-3 h-3 rounded-full bg-gray-300 cursor-pointer transition-all hover:bg-blue-500';
      dot.addEventListener('click', () => {
        currentIndex = i;
        updateSlider();
      });
      paginationContainer.appendChild(dot);
    }

    const container = document.getElementById('project-slider-container');
    if (container && !document.querySelector('.pagination')) {
      container.appendChild(paginationContainer);
    }
  };

  const startAutoSlide = () => {
    clearInterval(autoSlideInterval as NodeJS.Timeout);
    autoSlideInterval = setInterval(() => {
      const totalItems = projects.length;
      const itemsToShow = window.innerWidth < 768 ? 1 : 2;
      if (currentIndex < totalItems - itemsToShow) {
        currentIndex++;
      } else {
        currentIndex = 0;
      }
      updateSlider();
    }, 4000);
  };

  const initSlider = () => {
    if (sliderInitialized) return;
    sliderInitialized = true;

    try {
      const prevBtn = document.getElementById('prevBtn');
      const nextBtn = document.getElementById('nextBtn');

      if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', goToPrev);
        nextBtn.addEventListener('click', goToNext);
      }

      const pagination = document.querySelector('.pagination');
      if (pagination) pagination.remove();

      createPagination();
      startAutoSlide();

      window.addEventListener('resize', () => {
        updateSlider();
        const pagination = document.querySelector('.pagination');
        if (pagination) pagination.remove();
        createPagination();
        startAutoSlide();
      });

      updateSlider();
    } catch (err) {
      console.error('Ошибка инициализации слайдера:', err);
    }
  };

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
        <Link to="/projects" className="block">Наши проекты</Link>
      </h2>
      {error && <p className="text-[var(--accent-hover)] text-center mb-4">{error}</p>}
      {/* Контейнер слайдера */}
      <div className="relative max-w-6xl mx-auto overflow-hidden px-4" id="project-slider-container">
        <div id="project-slider" className="flex transition-transform duration-500 ease-in-out">
          {projects.map((project) => {
            const getPath = () => {
              if (project.title === 'Сайт компании') return '/projects/cmpsite';
              if (project.title === 'Мобильное приложение') return '/projects/mobile';
              return `/projects/${project.id}`;
            };
            return (
              <div key={project.id} className="w-1/2 px-2 flex-shrink-0">
                <Link
                  to={getPath()}
                  className="block bg-white p-6 rounded-lg shadow-md cursor-pointer transition-all hover:shadow-xl h-full flex flex-col"
                >
                  {/* Заголовок + иконка */}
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
                  {/* Краткое описание */}
                  <p className="mt-2 text-[--neutral-darkgray] line-clamp-2">{project.short_description}</p>
                  <p className="mt-2 text-sm text-gray-500">Команда: {project.team_name}</p>
                  {/* Полное описание */}
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3 flex-grow">
                    <p className="text-sm text-gray-700">{project.description}</p>
                    {/* Технологии */}
                    <div>
                      <strong className="block mb-1 text-gray-800">Технологии:</strong>
                      <ul className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, idx) => (
                          <li key={idx} className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                            {tech.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Участники */}
                    <div>
                      <strong className="block mb-1 text-gray-800">Участники:</strong>
                      <ul className="flex flex-wrap items-center gap-2">
                        {project.team_members.map((member, idx) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            {member.avatar ? (
                              <img
                                src={member.avatar}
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
              </div>
            );
          })}
        </div>

        {/* Кнопки навигации */}
        <button
          id="prevBtn"
          className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
        >
          ❮
        </button>
        <button
          id="nextBtn"
          className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white p-2 rounded-full shadow-md z-10"
        >
          ❯
        </button>
      </div>
    </section>
  );
};

export default OurProjectsMainPage;