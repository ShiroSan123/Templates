import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useAppContext } from '@/app/AppContext';
import type { Project } from '../../../shared/types';
import { DBourProjects } from '../../../data/OurProjects';
import { bg, cardBg, accentText, subtleText } from '@/data/theme';
import clsx from 'clsx';

const CARD_GAP = 16;

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

const OurProjectsSlider: React.FC = () => {
  const dark = useAppContext().settings.darkMode;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  /* мок-загрузка */
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        setProjects(DBourProjects);
      } catch {
        setError('Ошибка загрузки проектов.');
      } finally {
        setLoading(false);
      }
    }, 600);
    return () => clearTimeout(t);
  }, []);

  const itemsPerView = useMemo(() => {
    const w = window.innerWidth;
    if (w < 640) return 1;
    if (w < 1024) return 2;
    return 3;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const next = window.innerWidth < 640 ? 1 : window.innerWidth < 1024 ? 2 : 3;
      setIndex(i => clamp(i, 0, Math.max(projects.length - next, 0)));
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [projects.length]);

  /* навигация */
  const goPrev = useCallback(
    () =>
      setIndex(i => clamp(i - 1, 0, Math.max(projects.length - itemsPerView, 0))),
    [projects.length, itemsPerView]
  );
  const goNext = useCallback(
    () =>
      setIndex(i => clamp(i + 1, 0, Math.max(projects.length - itemsPerView, 0))),
    [projects.length, itemsPerView]
  );

  /* swipe */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let startX = 0;
    let isDown = false;

    const down: EventListener = e => {
      isDown = true;
      const ev = e as TouchEvent | MouseEvent;
      startX = 'touches' in ev ? ev.touches[0].clientX : ev.clientX;
    };

    const move: EventListener = e => {
      if (!isDown) return;
      const ev = e as TouchEvent | MouseEvent;
      const x = 'touches' in ev ? ev.touches[0].clientX : ev.clientX;
      if (Math.abs(x - startX) > 60) {
        x > startX ? goPrev() : goNext();
        isDown = false;
      }
    };

    const up: EventListener = () => {
      isDown = false;
    };

    const events = ['touchstart', 'mousedown', 'touchmove', 'mousemove', 'touchend', 'mouseup', 'mouseleave'];
    events.forEach(ev =>
      el.addEventListener(
        ev,
        ev === 'touchmove' || ev === 'mousemove' ? move : ev === 'touchstart' || ev === 'mousedown' ? down : up
      )
    );

    return () =>
      events.forEach(ev =>
        el.removeEventListener(
          ev,
          ev === 'touchmove' || ev === 'mousemove' ? move : ev === 'touchstart' || ev === 'mousedown' ? down : up
        )
      );
  }, [goPrev, goNext]);

  if (loading) {
    return (
      <section className={`flex items-center justify-center py-24 ${bg(dark)}`}>
        <Loader2 className={`h-8 w-8 animate-spin ${accentText(dark)}`} />
      </section>
    );
  }

  return (
    <section className={clsx('relative py-20 max-w-6xl mx-auto', bg(dark))}>
      {/* декоративные градиенты */}
      <div className="absolute top-1/3 -left-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl -z-10" />
      <div className="absolute bottom-1/3 -right-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl -z-10" />

      <div className="w-full max-w-[var(--max-w-page)] mx-auto px-6">
        <h2 className={`mb-10 text-center font-orbitron text-4xl font-bold ${accentText(dark)}`}>
          <Link to="/projects" className="inline-block hover:underline">
            Наши проекты
          </Link>
        </h2>

        {error && <p className={`text-center ${accentText(dark)}`}>{error}</p>}

        <div ref={containerRef} className="relative mx-auto overflow-hidden px-4">
          <div
            className="flex transition-transform duration-500 ease-in-out py-4"
            style={{
              gap: `${CARD_GAP}px`,
              transform: `translateX(-${index * (100 / itemsPerView)}%)`,
              width: `${(projects.length * 100) / itemsPerView}%`,
            }}
          >
            {projects.map(p => (
              <div key={p.id} style={{ width: `${100 / projects.length}%` }} className="flex-shrink-0">
                <ProjectCard project={p} dark={dark} />
              </div>
            ))}
          </div>

          {projects.length > itemsPerView && (
            <>
              <NavButton direction="prev" onClick={goPrev} disabled={index === 0} dark={dark} />
              <NavButton
                direction="next"
                onClick={goNext}
                disabled={index === projects.length - itemsPerView}
                dark={dark}
              />
            </>
          )}
        </div>
      </div>
    </section>
  );
};

/* ========= card ========= */
interface CardProps {
  project: Project;
  dark: boolean;
}
const ProjectCard: React.FC<CardProps> = ({ project, dark }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.4 }}
    className={`h-full w-full rounded-2xl p-6 shadow-md hover:shadow-xl ${cardBg(dark)}`}
  >
    <div className="mb-2 flex items-start justify-between">
      <Link to={`/projects/${project.id}`} className="flex h-full flex-col">
        <h3 className={`flex items-center gap-2 font-orbitron text-lg font-semibold ${accentText(dark)}`}>
          <span className="text-2xl">{project.icon}</span> {project.title}
        </h3>
      </Link>
      <span
        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
          project.status === 'completed'
            ? dark
              ? 'bg-green-900/50 text-green-300'
              : 'bg-green-100 text-green-700'
            : dark
            ? 'bg-yellow-900/50 text-yellow-300'
            : 'bg-yellow-100 text-yellow-700'
        }`}
      >
        {project.status === 'completed' ? 'Готов' : 'В разработке'}
      </span>
    </div>

    <p className={`line-clamp-3 leading-relaxed ${subtleText(dark)}`}>{project.description}</p>

    <div className="mt-4">
      <strong className={`mb-1 block ${subtleText(dark)}`}>Технологии:</strong>
      <ul className="flex flex-wrap gap-1.5">
        {project.technologies.map(t => (
          <span
            key={t.name}
            className={`rounded-full px-3 py-1 text-xs ${
              dark ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-700'
            }`}
          >
            {t.name}
          </span>
        ))}
      </ul>
    </div>

    <footer className={`mt-4 text-xs ${subtleText(dark)}`}>Команда: {project.team_name}</footer>
  </motion.div>
);

/* ========= nav buttons ========= */
interface NavProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  disabled: boolean;
  dark: boolean;
}
const NavButton: React.FC<NavProps> = ({ direction, onClick, disabled, dark }) => (
  <Button
    size="icon"
    onClick={onClick}
    disabled={disabled}
    className={`absolute top-1/2 -translate-y-1/2 shadow-md md:flex ${
      dark
        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
        : 'bg-white hover:bg-gray-100 text-gray-800'
    }`}
    style={direction === 'prev' ? { left: -24 } : { right: -24 }}
  >
    {direction === 'prev' ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
  </Button>
);

export default OurProjectsSlider;