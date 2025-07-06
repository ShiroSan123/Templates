import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { Project } from '../shared/types';
import { DBourProjects } from '../data/OurProjects';

const OurProjectsMainPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [error, setError] = useState('');

  const sliderRef = useRef<HTMLDivElement>(null);
  let currentIndex = 0;
  let autoSlideInterval: NodeJS.Timeout | null = null;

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

  useEffect(() => {
    if (projects.length > 0) {
      initSlider();
    }
  }, [projects]);

  const getItemsToShow = () => {
    if (window.innerWidth < 640) return 1; // phones
    if (window.innerWidth < 1024) return 2; // tablets
    return 3; // desktops
  };

  const updateSlider = () => {
    const slider = sliderRef.current;
    const totalItems = projects.length;
    const itemsToShow = getItemsToShow();
    const offset = -currentIndex * (100 / itemsToShow);

    if (slider) {
      slider.style.transform = `translateX(${offset}%)`;
    }
  };

  const goToPrev = () => {
    if (currentIndex > 0) {
      currentIndex--;
      updateSlider();
    }
  };

  const goToNext = () => {
    const totalItems = projects.length;
    const itemsToShow = getItemsToShow();
    if (currentIndex < totalItems - itemsToShow) {
      currentIndex++;
      updateSlider();
    }
  };

  // const startAutoSlide = () => {
  //   clearInterval(autoSlideInterval as NodeJS.Timeout);
  //   autoSlideInterval = setInterval(() => {
  //     const totalItems = projects.length;
  //     const itemsToShow = getItemsToShow();
  //     if (currentIndex < totalItems - itemsToShow) {
  //       currentIndex++;
  //     } else {
  //       currentIndex = 0;
  //     }
  //     updateSlider();
  //   }, 4000);
  // };

  const initSlider = () => {
    window.addEventListener('resize', () => {
      updateSlider();
      // startAutoSlide();
    });

    initSwipeHandlers();
    // startAutoSlide();
    updateSlider();
  };

  // --- Swipe support ---
  const initSwipeHandlers = () => {
    const sliderContainer = document.getElementById('project-slider-container');
    if (!sliderContainer) return;

    let startX = 0;
    let isSwiping = false;

    sliderContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
      isSwiping = true;
    });

    sliderContainer.addEventListener('touchmove', (e) => {
      if (!isSwiping) return;
      const diffX = e.touches[0].clientX - startX;

      if (Math.abs(diffX) > 50) {
        if (diffX > 0) {
          goToPrev();
        } else {
          goToNext();
        }
        isSwiping = false;
      }
    });

    sliderContainer.addEventListener('touchend', () => {
      isSwiping = false;
    });
  };

  return (
    <section className="bg-gray-50 w-full py-5">
      <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
        <Link to="/projects" className="block">Наши проекты</Link>
      </h2>

      {error && <p className="text-[var(--accent-hover)] text-center mb-4">{error}</p>}

      <div className="relative max-w-6xl mx-auto overflow-hidden px-4" id="project-slider-container">
        <div
          ref={sliderRef}
          id="project-slider"
          className="flex transition-transform duration-500 ease-in-out"
        >
          {projects.map((project) => {
            const getPath = () => {
              if (project.title === 'Сайт компании') return '/projects/cmpsite';
              if (project.title === 'Мобильное приложение') return '/projects/mobile';
              return `/projects/${project.id}`;
            };
            return (
              <div
                key={project.id}
                className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/3 px-2 box-border py-5"
              >
                <Link
                  to={getPath()}
                  className="bg-white p-6 rounded-lg shadow-md cursor-pointer border-t-2 border-[var(--accent-color)] transition-all hover:shadow-xl h-full flex flex-col"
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

                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-3 flex-grow">
                    <p className="text-sm text-gray-700">{project.description}</p>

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

        {/* Кнопки навигации (только для планшетов и десктопов) */}
        <div className="hidden sm:flex">
          <button
            id="prevBtn"
            className="absolute top-1/2 left-0 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md z-10 text-xl flex items-center justify-center"
          >
            ❮
          </button>
          <button
            id="nextBtn"
            className="absolute top-1/2 right-0 transform -translate-y-1/2 bg-white p-3 rounded-full shadow-md z-10 text-xl flex items-center justify-center"
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  );
};

export default OurProjectsMainPage;
