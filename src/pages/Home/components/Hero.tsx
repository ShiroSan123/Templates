import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { bg, accentText, subtleText } from '@/data/theme';
import clsx from 'clsx';

const Hero: React.FC = () => {
  const dark = useAppContext().settings.darkMode;

  return (
    <section className={clsx('relative flex flex-col items-center justify-center overflow-hidden py-32 text-center', bg(dark))}>
      {/* декоративные пятна */}
      <div className="absolute -left-40 top-1/5 h-80 w-80 rounded-full bg-gradient-to-br from-[var(--accent-color)]/20 blur-2xl" />
      <div className="absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-gradient-to-tl from-blue-500/20 blur-2xl" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-color)]/30 to-transparent" />

      {/* лёгкий паттерн фона */}
      <div
        className="pointer-events-none absolute inset-0 -z-20 opacity-[0.015]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23000' fill-opacity='0.4' fill-rule='evenodd'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <div className="w-full max-w-[var(--max-w-page)] px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className={`font-orbitron text-5xl sm:text-6xl font-extrabold ${accentText(dark)}`}
        >
          Добро пожаловать в Lory
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className={`mx-auto mt-6 max-w-2xl text-lg sm:text-xl ${subtleText(dark)}`}
        >
          Откройте для себя инновационные решения, созданные с&nbsp;страстью и&nbsp;точностью.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-4"
        >
          <Button asChild size="lg" className={`flex items-center gap-2 ${dark ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
            <Link to="/about-us" className='text-white'>
              Узнать о нас <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;