import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/app/AppContext';
import type { Project } from '../../../shared/types';
import { DBourProjects } from '../../../data/OurProjects';
import { bg, cardBg, accentText, subtleText } from '@/data/theme';
import clsx from 'clsx';

const CARD_GAP = 16; // px

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(!!m.matches);
    onChange();
    m?.addEventListener?.('change', onChange);
    return () => m?.removeEventListener?.('change', onChange);
  }, []);
  return reduced;
}

function useResizeObserver<T extends HTMLElement>(
  onResize: (entry: DOMRectReadOnly) => void
) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    if (!ref.current || typeof ResizeObserver === 'undefined') return;
    const obs = new ResizeObserver(([entry]) => {
      const box = entry?.contentRect;
      if (box) onResize(box);
    });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [onResize]);
  return ref;
}

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

const OurProjectsSlider: React.FC = () => {
  const dark = useAppContext().settings.darkMode;
  const prefersReducedMotion = usePrefersReducedMotion();

  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // прокрутка
  const [index, setIndex] = useState(0);

  // геометрия
  const [containerWidth, setContainerWidth] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  // контейнер слайдера (видимая область)
  const viewportRef = useResizeObserver<HTMLDivElement>((rect) => {
    setContainerWidth(rect.width);
    // брейкпоинты привязаны к контейнеру, а не к window
    const next = rect.width < 640 ? 1 : rect.width < 1024 ? 2 : 3;
    setItemsPerView(next);
  });

  // мок-загрузка
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        setProjects(DBourProjects);
      } catch {
        setError('Ошибка загрузки проектов.');
      } finally {
        setLoading(false);
      }
    }, 400);
    return () => clearTimeout(t);
  }, []);

  const maxIndex = useMemo(() => Math.max(projects.length - itemsPerView, 0), [projects.length, itemsPerView]);

  // корректируем индекс при изменении размеров/данных
  useEffect(() => {
    setIndex((i) => clamp(i, 0, maxIndex));
  }, [maxIndex]);

  // ширина одного слайда (учёт gap)
  const slideWidth = useMemo(() => {
    if (itemsPerView <= 0) return 0;
    // Имеем itemsPerView карточек и (itemsPerView - 1) промежутков
    const totalGaps = (itemsPerView - 1) * CARD_GAP;
    return (containerWidth - totalGaps) / itemsPerView;
  }, [containerWidth, itemsPerView]);

  // обработчики навигации
  const goPrev = useCallback(() => setIndex((i) => clamp(i - 1, 0, maxIndex)), [maxIndex]);
  const goNext = useCallback(() => setIndex((i) => clamp(i + 1, 0, maxIndex)), [maxIndex]);

  // клавиатура
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goPrev, goNext]);

  // Pointer Events (мышь/тач)
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    let isPointerDown = false;
    let startX = 0;

    const handleDown = (e: PointerEvent) => {
      isPointerDown = true;
      startX = e.clientX;
      // чтобы drag не выделял текст
      (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
    };
    const handleMove = (e: PointerEvent) => {
      if (!isPointerDown) return;
      const dx = e.clientX - startX;
      // порог, чтобы не было ложных срабатываний
      if (Math.abs(dx) > Math.max(40, slideWidth * 0.08)) {
        dx > 0 ? goPrev() : goNext();
        isPointerDown = false;
      }
    };
    const handleUpOrLeave = () => {
      isPointerDown = false;
    };

    el.addEventListener('pointerdown', handleDown, { passive: true });
    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerup', handleUpOrLeave, { passive: true });
    el.addEventListener('pointercancel', handleUpOrLeave, { passive: true });
    el.addEventListener('pointerleave', handleUpOrLeave, { passive: true });

    return () => {
      el.removeEventListener('pointerdown', handleDown);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerup', handleUpOrLeave);
      el.removeEventListener('pointercancel', handleUpOrLeave);
      el.removeEventListener('pointerleave', handleUpOrLeave);
    };
  }, [viewportRef, goPrev, goNext, slideWidth]);

  if (loading) {
    return (
      <section className={clsx('flex items-center justify-center py-24', bg(dark))}>
        <Loader2 className={clsx('h-8 w-8 animate-spin', accentText(dark))} />
      </section>
    );
  }

  return (
    <section className={clsx('relative py-20 max-w-6xl mx-auto', bg(dark))} aria-labelledby="our-projects-heading">
      {/* декоративные градиенты */}
      <div className="pointer-events-none absolute top-1/3 -left-20 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-1/3 -right-20 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />

      <div className="w-full max-w-[var(--max-w-page)] mx-auto px-6">
        <h2
          id="our-projects-heading"
          className={clsx('mb-10 text-center font-orbitron text-4xl font-bold', accentText(dark))}
        >
          <Link to="/projects" className="inline-block hover:underline">
            Наши проекты
          </Link>
        </h2>

        {error && <p className={clsx('text-center', accentText(dark))}>{error}</p>}

        <div
          ref={viewportRef}
          className="relative mx-auto overflow-hidden px-4"
          role="region"
          aria-roledescription="carousel"
          aria-label="Слайдер проектов"
        >
          <div
            className="flex py-4 will-change-transform"
            style={{
              gap: `${CARD_GAP}px`,
              transform: `translateX(-${index * (slideWidth + CARD_GAP)}px)`,
              transition: prefersReducedMotion ? 'none' : 'transform 450ms cubic-bezier(.22,.61,.36,1)',
              width: projects.length > 0 ? projects.length * (slideWidth + CARD_GAP) - CARD_GAP : 0,
            }}
            aria-live="polite"
          >
            {projects.map((p, i) => (
              <div
                key={p.id}
                className="flex-shrink-0"
                style={{ width: `${slideWidth}px` }}
                aria-label={`Слайд ${i + 1} из ${projects.length}`}
                aria-current={i >= index && i < index + itemsPerView ? 'true' : undefined}
              >
                <ProjectCard project={p} dark={dark} />
              </div>
            ))}
          </div>

          {projects.length > itemsPerView && (
            <>
              <NavButton direction="prev" onClick={goPrev} disabled={index === 0} dark={dark} />
              <NavButton direction="next" onClick={goNext} disabled={index === maxIndex} dark={dark} />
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
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.25 }}
    transition={{ duration: 0.35 }}
    className={clsx('h-full w-full rounded-2xl p-6 shadow-md hover:shadow-xl', cardBg(dark))}
  >
    <div className="mb-2 flex items-start justify-between">
      <Link to={`/projects/${project.id}`} className="flex h-full flex-col focus:outline-none focus:underline">
        <h3 className={clsx('flex items-center gap-2 font-orbitron text-lg font-semibold', accentText(dark))}>
          <span className="text-2xl" aria-hidden>
            {project.icon}
          </span>{' '}
          {project.title}
        </h3>
      </Link>
      <span
        className={clsx(
          'whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium',
          project.status === 'completed'
            ? dark
              ? 'bg-green-900/50 text-green-300'
              : 'bg-green-100 text-green-700'
            : dark
            ? 'bg-yellow-900/50 text-yellow-300'
            : 'bg-yellow-100 text-yellow-700'
        )}
      >
        {project.status === 'completed' ? 'Готов' : 'В разработке'}
      </span>
    </div>

    <p className={clsx('line-clamp-3 leading-relaxed', subtleText(dark))}>{project.description}</p>

    {!!project.technologies?.length && (
      <div className="mt-4">
        <strong className={clsx('mb-1 block', subtleText(dark))}>Технологии:</strong>
        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.map((t) => (
            <li key={t.name}>
              <span
                className={clsx(
                  'rounded-full px-3 py-1 text-xs',
                  dark ? 'bg-blue-900/30 text-blue-300' : 'bg-blue-50 text-blue-700'
                )}
              >
                {t.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    )}

    <footer className={clsx('mt-4 text-xs', subtleText(dark))}>Команда: {project.team_name}</footer>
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
    aria-label={direction === 'prev' ? 'Предыдущие проекты' : 'Следующие проекты'}
    className={clsx(
      'absolute top-1/2 -translate-y-1/2 shadow-md md:flex',
      dark ? 'bg-gray-700 hover:bg-gray-600 text-gray-200' : 'bg-white hover:bg-gray-100 text-gray-800'
    )}
    style={direction === 'prev' ? { left: -24 } : { right: -24 }}
  >
    {direction === 'prev' ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
  </Button>
);

export default OurProjectsSlider;
