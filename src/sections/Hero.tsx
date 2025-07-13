import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useAppContext } from "@/app/AppContext";

/** Shared animation preset */
const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12 },
  }),
};

interface HeroProps {
  /** Технологические теги, отображаемые в Hero */
  tags?: string[];
}

const Hero: React.FC<HeroProps> = ({ tags = [] }) => {
  const { settings } = useAppContext();
  const isDarkMode = settings.darkMode;

  return (
    <section className={`relative isolate flex flex-col items-center justify-center overflow-hidden py-32 text-center ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      {/* background gradient */}
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${isDarkMode ? 'from-blue-900/10 via-gray-800/10 to-gray-900' : 'from-[var(--accent-color)]/20 via-transparent to-transparent'}`} />

      {/* decorative sparkles */}
      <Sparkles
        className={`pointer-events-none absolute -top-10 left-1/4 h-24 w-24 animate-pulse ${isDarkMode ? 'text-blue-400/20' : 'text-[var(--accent-color)]/30'}`}
        style={{ filter: "blur(2px)" }}
      />
      <Sparkles
        className={`pointer-events-none absolute -bottom-14 right-1/3 h-16 w-16 animate-pulse ${isDarkMode ? 'text-blue-400/10' : 'text-[var(--accent-color)]/20'}`}
        style={{ filter: "blur(2px)" }}
      />

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`font-orbitron text-5xl sm:text-6xl font-extrabold ${isDarkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`}
      >
        Добро пожаловать в Lory
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className={`mx-auto mt-6 max-w-2xl text-lg sm:text-xl ${isDarkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'}`}
      >
        Откройте для себя инновационные решения, созданные с&nbsp;страстью и&nbsp;точностью.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-10 flex flex-wrap justify-center gap-4"
      >
        <Button asChild size="lg" className={`flex items-center gap-2 ${isDarkMode ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
          <Link to="/about-us">
            Узнать о нас <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>

        {tags.length > 0 && (
          <div className="hidden flex-wrap items-center gap-2 sm:flex">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-3 py-1 text-xs ${isDarkMode ? 'bg-gray-800 text-blue-400 border border-blue-400/30' : 'border border-[var(--accent-color)] text-[var(--accent-color)]'}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>

      {/* Дополнительные декоративные элементы для темной темы */}
      {isDarkMode && (
        <>
          <div className="absolute inset-0 -z-20 bg-[url('/src/assets/dark-grid.svg')] opacity-10" />
          <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-blue-900/10 blur-3xl -z-10" />
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-blue-900/10 blur-3xl -z-10" />
        </>
      )}
    </section>
  );
};

export default Hero;