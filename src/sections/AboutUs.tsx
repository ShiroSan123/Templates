import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Code2, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";
import { useAppContext } from "@/app/AppContext";

interface AboutUsProps {
  /**
   * Список технологических тегов, которые будут динамически отображаться
   */
  tags?: string[];
}

const stats = [
  { icon: <TrendingUp className="w-6 h-6" />, label: "Лет на рынке", value: "5+" },
  { icon: <Users className="w-6 h-6" />, label: "Сотрудников", value: "40+" },
  { icon: <Code2 className="w-6 h-6" />, label: "Релизов", value: "120+" },
  { icon: <Sparkles className="w-6 h-6" />, label: "Партнёров", value: "25+" },
];

const milestones = [
  {
    year: 2025,
    title: "Запуск Lory.Lab",
    description: "Учредили компанию и выпустили первые три клиента‑сайта в продакшн.",
  },
];

const values = [
  {
    title: "Качество",
    text: "Мы придерживаемся высоких стандартов кода, дизайна и пользовательского опыта.",
  },
  {
    title: "Инновации",
    text: "Постоянно исследуем и внедряем передовые технологии, чтобы предлагать клиентам лучшие решения.",
  },
  {
    title: "Прозрачность",
    text: "Открытая коммуникация и честность — основа наших партнёрств.",
  },
  {
    title: "Комьюнити",
    text: "Создаём и поддерживаем профессиональное сообщество вокруг наших проектов.",
  },
];

const fadeInVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15 } }),
};

const AboutUs: React.FC<AboutUsProps> = ({ tags = [] }) => {
  const { settings } = useAppContext();
  const { darkMode } = settings;

  // Colors for dark/light modes
  const bgColor = darkMode ? 'bg-gray-900' : 'bg-white';
  const textColor = darkMode ? 'text-gray-100' : 'text-gray-900';
  const secondaryTextColor = darkMode ? 'text-gray-300' : 'text-gray-600';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';
  const accentColor = 'text-[var(--accent-color)]'; // Сохраняем акцентный цвет как есть

  return (
    <section className={`relative isolate overflow-hidden py-24 -z-10 sm:py-32 ${bgColor}`}>
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10"></div>

      {/* Hero */}
      <div className={`mx-auto max-w-5xl px-6 text-center lg:px-8 ${textColor}`}>
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`font-orbitron text-4xl sm:text-5xl font-extrabold ${accentColor} mb-6`}
        >
          🤩 Добро пожаловать в Lory.Lab
        </motion.h2>

        <p className={`mx-auto mt-4 max-w-3xl text-lg ${secondaryTextColor}`}>
          Мы — команда энтузиастов, создающая современные веб‑ и мобильные приложения, сервисы и цифровые продукты
          для бизнеса. Нас отличают внимание к деталям, экспертиза и любовь к технологиям.
        </p>
      </div>

      {/* Statistics */}
      <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-6 px-6 sm:grid-cols-4 lg:px-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            variants={fadeInVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            custom={idx}
            className={`flex flex-col items-center rounded-2xl p-4 shadow-md backdrop-blur-lg ${darkMode ? 'bg-gray-800/60' : 'bg-white/60'}`}
          >
            <div className={`mb-2 ${accentColor}`}>{stat.icon}</div>
            <span className={`text-2xl font-bold ${textColor}`}>{stat.value}</span>
            <span className={`text-sm ${secondaryTextColor}`}>{stat.label}</span>
          </motion.div>
        ))}
      </div>

      {/* What you'll learn */}
      <div className={`mx-auto mt-20 max-w-4xl px-6 lg:px-8 ${textColor}`}>
        <h3 className={`font-orbitron text-2xl font-semibold ${accentColor} mb-6`}>
          Здесь вы сможете узнать:
        </h3>
        <ul className={`space-y-4 text-lg ${secondaryTextColor}`}>
          <li className="flex items-start">
            <span className="mr-2">✅</span>
            <span>о наших последних проектах,</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✅</span>
            <span>технологиях, которые мы используем,</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✅</span>
            <span>том, как развивается наша компания,</span>
          </li>
          <li className="flex items-start">
            <span className="mr-2">✅</span>
            <span>даже найти возможность присоединиться к нашей команде.</span>
          </li>
        </ul>
      </div>

      {/* Values */}
      <div className={`mx-auto mt-20 max-w-6xl px-6 lg:px-8 ${textColor}`}>
        <h3 className={`font-orbitron text-2xl font-semibold ${accentColor} mb-8 text-center`}>
          Наши ценности
        </h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {values.map((value, idx) => (
            <motion.div
              key={value.title}
              variants={fadeInVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              custom={idx}
            >
              <Card className={`h-full ${cardBg} ${borderColor}`}>
                <CardContent className="p-6">
                  <h4 className={`text-xl font-semibold mb-2 ${textColor}`}>{value.title}</h4>
                  <p className={`text-sm ${secondaryTextColor} leading-relaxed`}>{value.text}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className={`mx-auto mt-20 max-w-4xl px-6 lg:px-8 ${textColor}`}>
        <h3 className={`font-orbitron text-2xl font-semibold ${accentColor} mb-8 text-center`}>
          Наш путь
        </h3>
        <ol className={`relative border-l ${borderColor}`}>
          {milestones.map((item, idx) => (
            <li key={item.year} className="mb-10 ml-6">
              <motion.span
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={idx}
                className="absolute -left-3 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent-color)] ring-4 ring-white"
              />
              <motion.h4
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={idx}
                className={`text-lg font-semibold ${textColor}`}
              >
                {item.year} — {item.title}
              </motion.h4>
              <motion.p
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={idx}
                className={`mt-2 text-base ${secondaryTextColor}`}
              >
                {item.description}
              </motion.p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tags cloud */}
      {tags.length > 0 && (
        <div className={`mx-auto mt-20 max-w-5xl px-6 lg:px-8 text-center ${textColor}`}>
          <h3 className={`font-orbitron text-2xl font-semibold ${accentColor} mb-6`}>
            Наш технологический стек
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {tags.map((tag, idx) => (
              <motion.span
                key={tag}
                variants={fadeInVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                custom={idx}
                className={`rounded-full border px-4 py-1 text-sm ${accentColor} ${borderColor}`}
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </div>
      )}

      {/* Call to actions */}
      <div className="mx-auto mt-24 flex flex-col items-center gap-6 sm:flex-row justify-center">
        <Button asChild size="lg" className="btn-neutral">
          <Link to="/about-us/team">О нашей команде</Link>
        </Button>
        <Button asChild variant="outline" size="lg" className={darkMode ? 'bg-gray-800 hover:bg-gray-700' : ''}>
          <Link to="/about-us/stack">О нашем стеке</Link>
        </Button>
      </div>
    </section>
  );
};

export default AboutUs;