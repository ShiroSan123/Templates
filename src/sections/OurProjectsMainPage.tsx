import React, { useEffect, useState, useRef, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../shared/types";
import { DBourProjects } from "../data/OurProjects";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAppContext } from "@/app/AppContext";

const CARD_GAP = 16; // px (Tailwind gap-4)

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const OurProjectsSlider: React.FC = () => {
  const { settings } = useAppContext();
  const isDarkMode = settings.darkMode;
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [index, setIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  /* mock fetch */
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        setProjects(DBourProjects);
      } catch {
        setError("Ошибка загрузки проектов.");
      } finally {
        setLoading(false);
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  /* items per view */
  const itemsPerView = useMemo(() => {
    if (typeof window === "undefined") return 3;
    const w = window.innerWidth;
    if (w < 640) return 1;
    if (w < 1024) return 2;
    return 3;
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const w = window.innerWidth;
      const next = w < 640 ? 1 : w < 1024 ? 2 : 3;
      setIndex((prev) => clamp(prev, 0, Math.max(projects.length - next, 0)));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [projects.length]);

  /* navigation */
  const goPrev = useCallback(() => setIndex((i) => clamp(i - 1, 0, Math.max(projects.length - itemsPerView, 0))), [projects.length, itemsPerView]);
  const goNext = useCallback(() => setIndex((i) => clamp(i + 1, 0, Math.max(projects.length - itemsPerView, 0))), [projects.length, itemsPerView]);

  /* swipe */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let startX = 0;
    let isDown = false;
    const down = (e: TouchEvent | MouseEvent) => {
      isDown = true;
      startX = "touches" in e ? e.touches[0].clientX : e.clientX;
    };
    const move = (e: TouchEvent | MouseEvent) => {
      if (!isDown) return;
      const x = "touches" in e ? e.touches[0].clientX : e.clientX;
      const diff = x - startX;
      if (Math.abs(diff) > 60) {
        diff > 0 ? goPrev() : goNext();
        isDown = false;
      }
    };
    const up = () => {
      isDown = false;
    };
    container.addEventListener("touchstart", down);
    container.addEventListener("touchmove", move);
    container.addEventListener("touchend", up);
    container.addEventListener("mousedown", down);
    container.addEventListener("mousemove", move);
    container.addEventListener("mouseup", up);
    container.addEventListener("mouseleave", up);
    return () => {
      container.removeEventListener("touchstart", down);
      container.removeEventListener("touchmove", move);
      container.removeEventListener("touchend", up);
      container.removeEventListener("mousedown", down);
      container.removeEventListener("mousemove", move);
      container.removeEventListener("mouseup", up);
      container.removeEventListener("mouseleave", up);
    };
  }, [goPrev, goNext]);

  if (loading) {
    return (
      <section className={`flex items-center justify-center py-24 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
        <Loader2 className={`h-8 w-8 animate-spin ${isDarkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`} />
      </section>
    );
  }

  return (
    <section className={`relative py-10 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <h2 className={`mb-10 text-center font-orbitron text-4xl font-bold ${isDarkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`}>
        <Link to="/projects" className="inline-block hover:underline">
          Наши проекты
        </Link>
      </h2>

      {error && <p className={`text-center ${isDarkMode ? 'text-red-400' : 'text-[var(--accent-hover)]'}`}>{error}</p>}

      <div ref={containerRef} className="relative mx-auto max-w-6xl overflow-hidden px-4">
        {/* track */}
        <div
          className="flex transition-transform duration-500 ease-in-out py-4"
          style={{
            gap: `${CARD_GAP}px`,
            transform: `translateX(-${index * (100 / itemsPerView)}%)`,
            width: `${(projects.length * 100) / itemsPerView}%`,
          }}
        >
          {projects.map((project) => (
            <div key={project.id} style={{ width: `${100 / projects.length}%` }} className="flex-shrink-0">
              <ProjectCard project={project} isDarkMode={isDarkMode} />
            </div>
          ))}
        </div>

        {/* arrows */}
        {projects.length > itemsPerView && (
          <>
            <NavButton direction="prev" onClick={goPrev} disabled={index === 0} isDarkMode={isDarkMode} />
            <NavButton direction="next" onClick={goNext} disabled={index === projects.length - itemsPerView} isDarkMode={isDarkMode} />
          </>
        )}
      </div>
    </section>
  );
};

/* card */
interface CardProps { 
  project: Project;
  isDarkMode: boolean;
}
const cardVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0 } };
const ProjectCard: React.FC<CardProps> = ({ project, isDarkMode }) => (
  <AnimatePresence initial={false}>
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4 }}
      className={`h-full w-full rounded-2xl p-6 shadow-md transition-all hover:shadow-xl ${
        isDarkMode 
          ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700' 
          : 'bg-white hover:bg-gray-50'
      }`}
    >
      <div className="mb-2 flex items-start justify-between">
        <Link to={`/projects/${project.id}`} className="flex h-full flex-col">
          <h3 className={`flex items-center gap-2 font-orbitron text-lg font-semibold ${
            isDarkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'
          }`}>
            <span className="text-2xl">{project.icon}</span>
            {project.title}
          </h3>
        </Link>
        <span
          className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${
            project.status === "completed" 
              ? isDarkMode 
                ? 'bg-green-900/50 text-green-300' 
                : 'bg-green-100 text-green-700'
              : isDarkMode 
                ? 'bg-yellow-900/50 text-yellow-300' 
                : 'bg-yellow-100 text-yellow-700'
          }`}
        >
          {project.status === "completed" ? "Готов" : "В разработке"}
        </span>
      </div>
      <p className={`line-clamp-3 leading-relaxed ${
        isDarkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'
      }`}>
        {project.description}
      </p>
      <div className="mt-4 flex-1">
        <strong className={`mb-1 block ${
          isDarkMode ? 'text-gray-300' : 'text-gray-800'
        }`}>
          Технологии:
        </strong>
        <ul className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span 
              key={tech.name} 
              className={`rounded-full px-3 py-1 text-xs ${
                isDarkMode 
                  ? 'bg-blue-900/30 text-blue-300' 
                  : 'bg-blue-50 text-blue-700'
              }`}
            >
              {tech.name}
            </span>
          ))}
        </ul>
      </div>
      <footer className={`mt-4 flex items-center gap-2 text-xs ${
        isDarkMode ? 'text-gray-400' : 'text-gray-500'
      }`}>
        Команда: {project.team_name}
      </footer>
    </motion.div>
  </AnimatePresence>
);

/* arrow button */
interface NavButtonProps { 
  direction: "prev" | "next"; 
  onClick: () => void; 
  disabled: boolean;
  isDarkMode: boolean;
}
const NavButton: React.FC<NavButtonProps> = ({ direction, onClick, disabled, isDarkMode }) => (
  <Button
    size="icon"
    onClick={onClick}
    disabled={disabled}
    className={`absolute top-1/2 hidden -translate-y-1/2 shadow-md md:flex ${
      isDarkMode 
        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
        : 'bg-white hover:bg-gray-100 text-gray-800'
    }`}
    style={direction === "prev" ? { left: -24 } : { right: -24 }}
  >
    {direction === "prev" ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
  </Button>
);

export default OurProjectsSlider;