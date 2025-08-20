import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useAppContext } from '@/app/AppContext';
import { bg, cardBg, accentText, subtleText } from '@/data/theme';

const defaultItems = [
  { title: 'Высокая доступность 99,9%', description: 'Надёжная инфраструктура и DevOps-культура.' },
  { title: '60% быстрее time-to-market', description: 'Контейнеризация и CI/CD на каждый проект.' },
  { title: 'AI-модули в проде', description: 'ML-команда интегрирует GPT-pipeline для клиентов.' },
  { title: 'UX-награды 2024', description: 'Премия Awwwards за мобильный дизайн.' },
  { title: '0 → 1 млн пользователей', description: 'Скейлинг SaaS-продукта за 10 месяцев.' },
];

const Top5: React.FC = () => {
  const dark = useAppContext().settings.darkMode;
  return (
    <section className={`relative py-28 max-w-6xl mx-auto ${bg(dark)}`}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-[var(--accent-color)]/30 to-transparent" />

      <div className="w-full max-w-[var(--max-w-page)] mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className={`mb-12 text-center font-orbitron text-4xl font-bold ${accentText(dark)}`}
        >
          Топ-5 достижений
        </motion.h2>

        <ul className="grid gap-6 md:grid-cols-2">
          {defaultItems.map((item, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.12 }}
              className={`relative overflow-hidden rounded-2xl p-6 shadow-md hover:shadow-xl ${cardBg(dark)}`}
            >
              <Star className={`pointer-events-none absolute -top-4 -left-4 h-16 w-16 rotate-12 ${accentText(dark)} opacity-10`} />
              <h3 className={`mb-2 flex items-center gap-3 font-orbitron text-lg font-semibold ${accentText(dark)}`}>
                <span className="text-2xl">{idx + 1}</span> {item.title}
              </h3>
              <p className={subtleText(dark)}>{item.description}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Top5;