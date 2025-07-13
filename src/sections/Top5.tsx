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

interface Top5Item {
  title: string;
  description: string;
}

interface Top5Props {
  /** Список достижений; если не передан, выводится дефолтный */
  items?: Top5Item[];
}

const defaultItems: Top5Item[] = [
  {
    title: "Высокая доступность 99,9%",
    description: "Надёжная инфраструктура и DevOps‑культура.",
  },
  {
    title: "60% быстрее time‑to‑market",
    description: "Контейнеризация и CI/CD на каждый проект.",
  },
  {
    title: "AI‑модули в проде",
    description: "ML‑команда интегрирует GPT‑pipeline для клиентов.",
  },
  {
    title: "UX‑награды 2024",
    description: "Премия Awwwards за мобильный дизайн.",
  },
  {
    title: "0 → 1 млн пользователей",
    description: "Скейлинг SaaS‑продукта за 10 месяцев.",
  },
];

const Top5: React.FC<Top5Props> = ({ items = defaultItems }) => {
  const { settings } = useAppContext();
  const isDarkMode = settings.darkMode;

  return (
    <section className={`mx-auto max-w-6xl px-6 py-24 ${isDarkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <motion.h2
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.5 }}
        className={`mb-12 text-center font-orbitron text-4xl sm:text-5xl font-extrabold ${isDarkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`}
      >
        Топ‑5 достижений
      </motion.h2>

      <ul className="grid gap-6 md:grid-cols-2">
        {items.map((item, idx) => (
          <motion.li
            key={idx}
            variants={fadeInVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={idx}
            className={`relative overflow-hidden rounded-2xl p-6 shadow-md transition-all hover:shadow-xl ${isDarkMode ? 'bg-gray-800 hover:bg-gray-700 border border-gray-700' : 'bg-white hover:bg-gray-50'}`}
          >
            {/* decorative star */}
            <Star className={`pointer-events-none absolute -top-4 -left-4 h-16 w-16 rotate-12 ${isDarkMode ? 'text-blue-400/10' : 'text-[var(--accent-color)]/10'}`} />

            <h3 className={`mb-2 flex items-center gap-3 font-orbitron text-lg font-semibold ${isDarkMode ? 'text-blue-400' : 'text-[var(--accent-color)]'}`}>
              <span className="text-2xl">{idx + 1}</span> {item.title}
            </h3>
            <p className={isDarkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'}>{item.description}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Top5;