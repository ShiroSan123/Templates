import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { bg, text, cardBg, accentText, subtleText } from '@/data/theme';
import clsx from 'clsx';

const Hero: React.FC = () => {
  const dark = useAppContext().settings.darkMode;

  return (
    <section
			data-inspect="HeroSection"
			className={clsx(
				'relative isolate flex flex-col items-center justify-center overflow-hidden py-32 text-center -z-10',
				bg(dark) // your helper → bg-gray-900 / bg-white
			)}
		>
			{/* single gradient that fades into the next section */}
			<div
				className={clsx(
					'absolute inset-0 -z-10',
					dark
						? 'bg-gray-900'
						: 'bg-white'
				)}
			/>
      <div/>
      <Sparkles className={`pointer-events-none absolute -top-10 left-1/4 h-24 w-24 animate-pulse ${dark ? 'text-blue-400/20' : 'text-[var(--accent-color)]/30'}`} style={{ filter: 'blur(2px)' }} />
      <Sparkles className={`pointer-events-none absolute -bottom-14 right-1/3 h-16 w-16 animate-pulse ${dark ? 'text-blue-400/10' : 'text-[var(--accent-color)]/20'}`} style={{ filter: 'blur(2px)' }} />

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
          <Link to="/about-us">
            Узнать о нас <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </motion.div>
    </section>
  );
};

export default Hero;