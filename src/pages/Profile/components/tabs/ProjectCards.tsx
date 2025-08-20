// src/components/ProfilePage/profile/tabs/ProjectCards.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { ExternalLink, Github, Users, Clock, Zap } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

interface ProjectCardsProps {
  member: TeamMember;
}

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description:
      'Full-stack marketplace with micro-service architecture, Stripe integration and real-time analytics.',
    image: 'https://via.placeholder.com/800x600?text=E-commerce+Platform',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Stripe', 'GraphQL'],
    stats: { users: '50K+', uptime: '99.9%', commits: 1200 },
    links: { demo: '#', github: '#' },
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Real-time Chat',
    description:
      'Web-socket powered chat with rooms, file-sharing and message encryption.',
    image: 'https://via.placeholder.com/800x600?text=Real-time+Chat',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB', 'JWT'],
    stats: { users: '12K+', uptime: '99.7%', commits: 850 },
    links: { demo: '#', github: '#' },
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Analytics Dashboard',
    description:
      'Interactive dashboard for visualizing big-data streams with D3 and Recharts.',
    image: 'https://via.placeholder.com/800x600?text=Analytics+Dashboard',
    tags: ['Vue 3', 'D3', 'Recharts', 'Fastify', 'Redis'],
    stats: { users: '8K+', uptime: '99.5%', commits: 600 },
    links: { demo: '#', github: '#' },
    status: 'In Progress',
  },
  {
    id: 4,
    title: 'Mobile App',
    description:
      'Cross-platform mobile application with React Native and Firebase backend.',
    image: 'https://via.placeholder.com/800x600?text=Mobile+App',
    tags: ['React Native', 'Firebase', 'TypeScript'],
    stats: { users: '20K+', uptime: '99.8%', commits: 700 },
    links: { demo: '#', github: '#' },
    status: 'Completed',
  },
];

export const ProjectCards: React.FC<ProjectCardsProps> = () => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

const sliderSettings = {
  dots: true,
  infinite: true,
  speed: 500,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: true,
  centerPadding: '0',
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 2 } },
    { breakpoint: 600, settings: { slidesToShow: 1 } },
  ],
  nextArrow: (
    <div className="slick-next !right-[-64px]"> {/* <-- +18 px отступ */}
      <div className="w-8 h-8 rounded-full bg-white dark:bg-gray-800/70 backdrop-blur-sm border border-gray-300 dark:border-gray-700 flex items-center justify-center">
        <svg className="w-4 h-4 text-gray-700 dark:text-gray-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </div>
  ),
  prevArrow: (
    <div className="slick-prev !left-[-64px]"> {/* <-- +18 px отступ */}
      <div className="w-8 h-8 rounded-full bg-white dark:bg-gray-800/70 backdrop-blur-sm border border-gray-300 dark:border-gray-700 flex items-center justify-center">
        <svg className="w-4 h-4 text-gray-700 dark:text-gray-200" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </div>
    </div>
  ),
};

const cardBase =
  'relative rounded-2xl overflow-hidden bg-white dark:bg-gray-800/40 ' +
  'border border-gray-200/50 dark:border-gray-700/50 ' +
  'shadow-md hover:shadow-lg hover:shadow-indigo-400/10 ' +   // мягкая тень
  'max-w-sm mx-auto cursor-pointer';

  return (
    <section className="py-8 px-4">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-gray-900 dark:text-white"
      >
        Проекты & кейсы
      </motion.h2>

      {projects.length > 3 ? (
        <div className="max-w-7xl mx-auto overflow-visible">
          <Slider {...sliderSettings}>
            {projects.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                whileHover={{
                  y: -12,
                  scale: 1.03,
                  boxShadow: '0 20px 40px -8px rgba(99, 102, 241, 0.45)',
                }}
                transition={{
                  delay: i * 0.08,
                  type: 'spring',
                  stiffness: 220,
                  damping: 25,
                }}
                className={cardBase}
              >
                <CardContent p={p} isDark={isDark} />
              </motion.div>
            ))}
          </Slider>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileHover={{
                y: -12,
                scale: 1.03,
                boxShadow: '0 20px 40px -8px rgba(99, 102, 241, 0.45)',
              }}
              transition={{
                delay: i * 0.08,
                type: 'spring',
                stiffness: 220,
                damping: 25,
              }}
              className={cardBase}
            >
              <CardContent p={p} isDark={isDark} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
};

const CardContent: React.FC<{ p: (typeof projects)[0]; isDark: boolean }> = ({
  p,
  isDark,
}) => (
  <>
    <div className="aspect-video w-full overflow-hidden">
      <img
        src={p.image}
        alt={p.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
    </div>

    <div className="p-6 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
          {p.title}
        </h3>
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full ${
            p.status === 'Completed'
              ? 'bg-green-100 dark:bg-green-500/20 text-green-700 dark:text-green-400'
              : 'bg-yellow-100 dark:bg-yellow-500/20 text-yellow-700 dark:text-yellow-400'
          }`}
        >
          {p.status}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
        {p.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {p.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-2 py-1 rounded bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-around text-xs mt-auto pt-4 border-t border-gray-200/20 dark:border-gray-700/20">
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
          <span>{p.stats.users}</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="w-4 h-4 text-green-500 dark:text-green-400" />
          <span>{p.stats.uptime}</span>
        </div>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4 text-yellow-500 dark:text-yellow-400" />
          <span>{p.stats.commits}</span>
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        {p.links.demo && (
          <a
            href={p.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition"
          >
            <ExternalLink className="w-4 h-4" /> Демо
          </a>
        )}
        {p.links.github && (
          <a
            href={p.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-gray-500 dark:text-gray-400 dark:hover:text-gray-200 transition"
          >
            <Github className="w-4 h-4" /> GitHub
          </a>
        )}
      </div>
    </div>
  </>
);