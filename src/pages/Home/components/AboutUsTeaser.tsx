import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/app/AppContext';
import { bg, accentText, subtleText } from '@/data/theme';
import clsx from 'clsx';

const AboutUsTeaser: React.FC = () => {
  const dark = useAppContext().settings.darkMode;

  const milestones = [
    {
      id: 'm2025',
      year: 2025,
      title: 'Запуск Lory.Lab',
      description: 'Учредили компанию и выпустили первые три клиента-сайта в продакшн.',
    },
  ];

  const values = [
    { id: 'v1', title: 'Качество', text: 'Мы придерживаемся высоких стандартов кода, дизайна и пользовательского опыта.' },
    { id: 'v2', title: 'Инновации', text: 'Постоянно внедряем передовые технологии для лучших решений.' },
    { id: 'v3', title: 'Прозрачность', text: 'Открытая коммуникация и честность — основа наших партнёрств.' },
    { id: 'v4', title: 'Комьюнити', text: 'Создаём и поддерживаем профессиональное сообщество вокруг проектов.' },
  ];

  return (
    <section className={clsx('relative py-20 max-w-6xl mx-auto', bg(dark))}>
      <div className="absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -top-20 -left-20 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500/10 blur-3xl" />
        <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-gradient-to-tl from-sky-500/10 blur-3xl" />
      </div>

      <div className="w-full max-w-[var(--max-w-page)] mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className={clsx('font-orbitron text-3xl font-bold', accentText(dark))}>
            Наша миссия
          </h2>
          <p className={clsx('mt-4 text-lg', subtleText(dark))}>
            Мы создаём цифровые продукты, которые помогают бизнесу расти и упрощают жизнь людей.
          </p>

          {/* Milestones */}
          <div className="mt-8">
            <ul className="relative border-l border-gray-300 dark:border-gray-700">
              {milestones.map(m => (
                <li key={m.id} className="mb-6 ml-6">
                  <span className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 ring-4 ring-white dark:ring-gray-900" />
                  <h4 className={clsx('text-lg font-semibold', accentText(dark))}>
                    {m.year} — {m.title}
                  </h4>
                  <p className={clsx('text-sm', subtleText(dark))}>{m.description}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Values */}
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {values.map(v => (
              <div
                key={v.id}
                className={clsx('rounded-xl p-4 shadow', dark ? 'bg-gray-800' : 'bg-white')}
              >
                <h3 className={clsx('font-semibold', accentText(dark))}>{v.title}</h3>
                <p className={clsx('text-sm', subtleText(dark))}>{v.text}</p>
              </div>
            ))}
          </div>

          <Button asChild size="lg" className={`mt-8 ${dark ? 'bg-blue-600 hover:bg-blue-700' : ''}`}>
            <Link to="/about-us" className='text-white'>Узнать больше</Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUsTeaser;