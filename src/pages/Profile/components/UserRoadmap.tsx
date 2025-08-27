// src/components/ProfilePage/components/UserRoadmap.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../EditModeContext';
import { Plus } from 'lucide-react';

interface RoadmapItem {
  year: number;
  title: string;
  description: string;
  achievements: string[];
  id?: number;
}

interface UserRoadmapProps {
  member: TeamMember;
}

/* ----------  Константы разметки ---------- */
const COLS = 3;
const CARD_W = 20;   // rem
const CARD_H = 10;   // rem
const GAP_X = 4;     // rem
const GAP_Y = 8;     // rem
const DELAY = 300;

export const UserRoadmap: React.FC<UserRoadmapProps> = ({ member }) => {
  const { settings } = useAppContext();
  const { isEditMode, editedMember, setEditedMember } = useEditMode();
  const isDark = settings.darkMode;

  const roadmap: RoadmapItem[] =
    editedMember?.roadmap ?? member.roadmap ?? [
      { year: 2020, title: 'Junior Dev',  description: 'React & Node.js', achievements: ['First app', 'REST API'] },
      { year: 2021, title: 'Middle Dev',  description: 'Full-stack',      achievements: ['Microservices', 'Team lead'] },
      { year: 2022, title: 'Senior Dev',  description: 'Architecture',    achievements: ['System design', 'Mentor'] },
      { year: 2023, title: 'Lead Dev',    description: 'Strategic',       achievements: ['10+ projects', '15 devs'] },
      { year: 2024, title: 'Tech Lead',   description: 'Company-wide',    achievements: ['Board', 'Innovation'] },
    ];

  /* ----------  Добавление нового этапа ---------- */
  const [showAddModal, setShowAddModal] = useState(false);
  const openAddModal = () => setShowAddModal(true);
  const closeAddModal = () => setShowAddModal(false);

  const handleAdd = (newStage: Omit<RoadmapItem, 'id'>) => {
    const updated = {
      ...(editedMember ?? member),
      roadmap: [...roadmap, { ...newStage, id: Date.now() }],
    };
    setEditedMember?.(updated);
    closeAddModal();
  };

  /* ----------  Позиции карточек ---------- */
  const positions = roadmap.map((_, i) => {
    const row = Math.floor(i / COLS);
    const col = row % 2 === 0 ? i % COLS : COLS - 1 - (i % COLS); // змейка
    return { row, col };
  });

  /* ----------  Вспомогательные функции ---------- */
  const px = (c: number) => c * (CARD_W + GAP_X) + CARD_W / 2;
  const py = (r: number) => r * (CARD_H + GAP_Y) + CARD_H / 2;

  return (
    <section className={`w-full py-20 ${isDark ? 'bg-transparent' : 'bg-transparent'}`}>
      {/* Заголовок + кнопка добавления */}
      <div className="flex items-center justify-center gap-4 mb-16">
        <h2
          className={`text-5xl font-extrabold text-center bg-clip-text text-transparent ${
            isDark ? 'bg-gradient-to-r from-emerald-400 to-sky-400' : 'bg-gradient-to-r from-emerald-500 to-sky-500'
          }`}
        >
          Professional Journey
        </h2>

        {isEditMode && (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={openAddModal}
            className="p-2 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-lg"
            title="Добавить этап"
          >
            <Plus size={20} />
          </motion.button>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4">
        {/* Контейнер-поле с фиксированной шириной */}
        <div
          className="relative mx-auto"
          style={{
            width: `${COLS * CARD_W + (COLS - 1) * GAP_X}rem`,
            height: `${Math.max(...positions.map((p) => p.row)) * (CARD_H + GAP_Y) + CARD_H}rem`,
          }}
        >
          {positions.map((pos, index) => {
            const item = roadmap[index];
            const delay = index * DELAY;

            /* --- Линия к следующей карточке --- */
            const nextPos = positions[index + 1];
            const length =
              nextPos &&
              Math.sqrt(
                Math.pow(px(nextPos.col) - px(pos.col), 2) +
                  Math.pow(py(nextPos.row) - py(pos.row), 2)
              );
            const angle =
              nextPos &&
              Math.atan2(
                py(nextPos.row) - py(pos.row),
                px(nextPos.col) - px(pos.col)
              ) *
                180 /
                Math.PI;

            return (
              <div key={item.id ?? index}>
                {/* Линия-переход */}
                {nextPos && (
                  <div
                    className={`absolute rounded-full bg-gradient-to-r ${
                      isDark ? 'from-emerald-400 to-sky-400' : 'from-emerald-400 to-sky-400'
                    }`}
                    style={{
                      width: `${length}rem`,
                      height: '0.25rem',
                      top: `${py(pos.row) - 0.125}rem`,
                      left: `${px(pos.col)}rem`,
                      transformOrigin: 'left center',
                      transform: `rotate(${angle}deg)`,
                      zIndex: 0,
                    }}
                  />
                )}

                {/* Карточка */}
                <motion.div
                  className={`absolute rounded-3xl p-8 shadow-2xl border transform transition-all duration-700 ease-out opacity-0 translate-y-10 hover:scale-105 animate-fadeIn ${
                    isDark
                      ? 'bg-gray-800 border-gray-700 shadow-slate-900/50'
                      : 'bg-white border-slate-200 shadow-slate-300/50'
                  }`}
                  style={{
                    width: `${CARD_W}rem`,
                    height: `${CARD_H}rem`,
                    top: `${py(pos.row) - CARD_H / 2}rem`,
                    left: `${px(pos.col) - CARD_W / 2}rem`,
                    animationDelay: `${delay}ms`,
                    animationFillMode: 'forwards',
                  }}
                >
                  <div
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 text-white text-sm font-bold px-4 py-1 rounded-full shadow-md bg-gradient-to-r ${
                      isDark ? 'from-emerald-400 to-sky-400' : 'from-emerald-400 to-sky-400'
                    }`}
                  >
                    {item.year}
                  </div>

                  <h3
                    className={`text-2xl font-bold mb-3 ${
                      isDark
                        ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-sky-400'
                        : 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-sky-500'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className={`mb-5 leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.achievements.map((a, i) => (
                      <span
                        key={i}
                        className={`text-xs font-medium px-3 py-1 rounded-full ${
                          isDark
                            ? 'bg-gradient-to-r from-emerald-900/50 to-sky-900/50 text-emerald-300 border border-emerald-800'
                            : 'bg-gradient-to-r from-emerald-50 to-sky-50 text-emerald-700 border border-emerald-200'
                        }`}
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ----------  Модальное окно добавления ---------- */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={closeAddModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative w-full max-w-sm rounded-2xl p-6 ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className={`text-lg font-semibold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Добавить этап
              </h3>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  handleAdd({
                    year: Number(fd.get('year')),
                    title: String(fd.get('title')).trim(),
                    description: String(fd.get('description')).trim(),
                    achievements: String(fd.get('achievements'))
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  });
                }}
                className="space-y-4"
              >
                <input
                  name="year"
                  type="number"
                  placeholder="Год"
                  required
                  className={`w-full px-3 py-2 rounded-lg border ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />
                <input
                  name="title"
                  type="text"
                  placeholder="Должность / этап"
                  required
                  className={`w-full px-3 py-2 rounded-lg border ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />
                <input
                  name="description"
                  type="text"
                  placeholder="Краткое описание"
                  required
                  className={`w-full px-3 py-2 rounded-lg border ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />
                <input
                  name="achievements"
                  type="text"
                  placeholder="Достижения через запятую"
                  className={`w-full px-3 py-2 rounded-lg border ${
                    isDark
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                      : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                  } focus:outline-none focus:ring-2 focus:ring-emerald-500`}
                />

                <div className="flex gap-3 justify-end pt-2">
                  <button
                    type="button"
                    onClick={closeAddModal}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isDark
                        ? 'bg-gray-700 text-gray-200 hover:bg-gray-600'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Отмена
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg text-sm font-medium hover:shadow-lg transition-shadow"
                  >
                    Добавить
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};