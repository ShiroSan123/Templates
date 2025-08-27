// src/components/ProjectCards.tsx
import React from 'react';
import { useAppContext } from '@/app/AppContext';
import { ExternalLink, Github, Users, Clock, Zap } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  stats: { users: string; uptime: string; commits: number };
  links: { demo?: string; github?: string };
  status: string;
}


const projects: Project[] = [
  { id: 1, title: 'E-commerce', description: 'Full-stack marketplace.', image: 'https://via.placeholder.com/400x225/E5E7EB/374151?text=E-commerce', tags: ['Next.js', 'Stripe'], stats: { users: '50K+', uptime: '99.9%', commits: 1200 }, links: { demo: '#', github: '#' }, status: 'Completed' },
  { id: 2, title: 'Real-time Chat', description: 'Web-socket chat.', image: 'https://via.placeholder.com/400x225/E5E7EB/374151?text=Chat', tags: ['React', 'Socket.io'], stats: { users: '12K+', uptime: '99.7%', commits: 850 }, links: { demo: '#', github: '#' }, status: 'Completed' },
  { id: 3, title: 'Analytics', description: 'Interactive dashboard.', image: 'https://via.placeholder.com/400x225/E5E7EB/374151?text=Dashboard', tags: ['Vue', 'D3'], stats: { users: '8K+', uptime: '99.5%', commits: 600 }, links: { demo: '#', github: '#' }, status: 'In Progress' },
  { id: 4, title: 'Mobile App', description: 'React Native + Firebase.', image: 'https://via.placeholder.com/400x225/E5E7EB/374151?text=Mobile', tags: ['RN', 'Firebase'], stats: { users: '20K+', uptime: '99.8%', commits: 700 }, links: { demo: '#', github: '#' }, status: 'Completed' },
];

export const ProjectCards: React.FC = () => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    centerPadding: '0',
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
    nextArrow: <Arrow />,
    prevArrow: <Arrow />,
  };

  return (
    <section className="py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-900 dark:text-gray-100">
        Проекты & кейсы
      </h2>

      {/* отступы, чтобы стрелки не перекрывали карточки */}
      <div className="max-w-6xl mx-auto px-10">
        <Slider {...sliderSettings}>
          {projects.map((p) => (
            <div key={p.id} className="px-3">
              <Card p={p} isDark={isDark} />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

// Карточка с яркими бордерами для светлой темы
const Card: React.FC<{ p: Project; isDark: boolean }> = ({ p, isDark }) => (
  <div
    className={`w-80 h-[420px] mx-auto rounded-2xl overflow-hidden
                bg-white dark:bg-gray-800
                shadow-md dark:shadow-gray-700/30
                border-2 border-gray-300 dark:border-gray-600
                flex flex-col`}
  >
    <img src={p.image} alt={p.title} className="w-full h-48 object-cover" />
    <div className="p-5 flex flex-col gap-3 flex-1">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{p.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{p.description}</p>

      <div className="flex flex-wrap gap-2">
        {p.tags.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
            {t}
          </span>
        ))}
      </div>

      <div className="flex justify-around text-sm mt-auto pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400"><Users size={14} /> {p.stats.users}</div>
        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400"><Zap size={14} /> {p.stats.uptime}</div>
        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400"><Clock size={14} /> {p.stats.commits}</div>
      </div>

      <div className="flex gap-4 text-sm font-semibold">
        {p.links.demo && (
          <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
            <ExternalLink size={16} /> Демо
          </a>
        )}
        {p.links.github && (
          <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 flex items-center gap-1">
            <Github size={16} /> GitHub
          </a>
        )}
      </div>
    </div>
  </div>
);

// Стрелки без кругов
const Arrow: React.FC<React.ComponentProps<'button'>> = ({ className, onClick }) => (
  <button
    onClick={onClick}
    className={`absolute top-1/2 -translate-y-1/2 z-10
                text-4xl font-bold text-gray-500 dark:text-gray-300
                hover:text-gray-800 dark:hover:text-gray-100 transition
                ${className?.includes('slick-prev') ? '-left-8' : '-right-8'}`}
  >
    {className?.includes('slick-prev') ? '‹' : '›'}
  </button>
);