// src/pages/home/Testimonials.tsx
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAppContext } from '@/app/AppContext';
import { bg, accentText, subtleText } from '@/data/theme';
import clsx from 'clsx';

type T = {
  id: string;
  name: string;
  position: string;
  text: string;
  photo: string;
};

const Testimonials: React.FC = () => {
  const dark = useAppContext().settings.darkMode;
  const [list, setList] = useState<T[]>([]);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    import('@/data/testimonials.json').then((m) => setList(m.default));
  }, []);

  if (!list.length) return null;

  const next = () => setIdx((i) => (i + 1) % list.length);
  const prev = () => setIdx((i) => (i - 1 + list.length) % list.length);

  return (
    <section className={clsx('py-16', bg(dark))}>
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className={clsx('font-orbitron text-3xl font-bold mb-8', accentText(dark))}>
          Отзывы клиентов
        </h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={list[idx].id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className={clsx(
                'rounded-2xl p-6 shadow-lg',
                dark ? 'bg-gray-800' : 'bg-white'
              )}
            >
              <img
                src={list[idx].photo}
                alt={list[idx].name}
                className="mx-auto mb-4 h-20 w-20 rounded-full object-cover"
                loading="lazy"
              />
              <p className={clsx('mb-2', subtleText(dark))}>{list[idx].text}</p>
              <strong className={accentText(dark)}>{list[idx].name}</strong>
              <p className={clsx('text-sm', subtleText(dark))}>{list[idx].position}</p>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            aria-label="Предыдущий"
            className="absolute left-0 top-1/2 -translate-y-1/2 rounded-full bg-gray-200 p-2 dark:bg-gray-700"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            aria-label="Следующий"
            className="absolute right-0 top-1/2 -translate-y-1/2 rounded-full bg-gray-200 p-2 dark:bg-gray-700"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;