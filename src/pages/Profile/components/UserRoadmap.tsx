// src/components/ProfilePage/profile/UserRoadmap.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';

interface UserRoadmapProps {
  member: TeamMember;
}

interface RoadmapItem {
  year: number;
  title: string;
  description: string;
  achievements: string[];
}

export const UserRoadmap: React.FC<UserRoadmapProps> = ({ member }) => {
  const roadmap: RoadmapItem[] = member.roadmap ?? [
    { year: 2020, title: 'Junior Dev', description: 'React & Node.js', achievements: ['First app', 'REST API'] },
    { year: 2021, title: 'Middle Dev', description: 'Full-stack', achievements: ['Microservices', 'Team lead'] },
    { year: 2022, title: 'Senior Dev', description: 'Architecture', achievements: ['System design', 'Mentor'] },
    { year: 2023, title: 'Lead Dev', description: 'Strategic', achievements: ['10+ projects', '15 devs'] },
    { year: 2024, title: 'Tech Lead', description: 'Company-wide', achievements: ['Board', 'Innovation'] },
  ];

  const COLS = 3;
  const DELAY = 300;

  const positions = roadmap.map((_, i) => {
    const row = Math.floor(i / COLS);
    const col = i % COLS;
    const reverse = row % 2 !== 0;
    return { row, col, reverse };
  });

  return (
    <section className="w-full py-20 bg-gradient-to-br from-white via-slate-50 to-slate-100">
      <h2 className="text-5xl font-extrabold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-sky-500">
        Professional Journey
      </h2>

      <div className="max-w-7xl mx-auto px-4">
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-y-20 gap-x-12">
          {positions.map((pos, index) => {
            const item = roadmap[index];
            const delay = index * DELAY;

            // координаты центра карточки (в rem)
            const CARD_W = 20; // ~320px
            const CARD_H = 10; // ~160px
            const GAP_X = 4;   // ~64px
            const GAP_Y = 8;   // ~128px

            const x = pos.reverse ? (COLS - 1 - pos.col) : pos.col;
            const y = pos.row;

            const px = x * (CARD_W + GAP_X) + CARD_W / 2;
            const py = y * (CARD_H + GAP_Y) + CARD_H / 2;

            const nextPos = positions[index + 1];
            const nextX = nextPos ? (nextPos.reverse ? COLS - 1 - nextPos.col : nextPos.col) : null;
            const nextY = nextPos ? nextPos.row : null;

            const nextPx = nextX !== null ? nextX * (CARD_W + GAP_X) + CARD_W / 2 : null;
            const nextPy = nextY !== null ? nextY * (CARD_H + GAP_Y) + CARD_H / 2 : null;

            // вычисляем угол и длину линии
            const angle = nextPx !== null && nextPy !== null
              ? Math.atan2(nextPy - py, nextPx - px) * 180 / Math.PI
              : 0;

            const length = nextPx !== null && nextPy !== null
              ? Math.sqrt(Math.pow(nextPx - px, 2) + Math.pow(nextPy - py, 2))
              : 0;

            return (
              <div
                key={index}
                className="relative"
                style={{
                  gridColumn: pos.reverse ? COLS - pos.col : pos.col + 1,
                  gridRow: pos.row + 1,
                }}
              >
                {/* Линия к следующей карточке */}
                {nextPx !== null && nextPy !== null && (
                  <div
                    className="absolute bg-gradient-to-r from-emerald-400 to-sky-400 rounded-full"
                    style={{
                      width: `${length}rem`,
                      height: '0.25rem',
                      top: `calc(50% - 0.125rem)`,
                      left: `calc(50% + 0.5rem)`,
                      transformOrigin: 'left center',
                      transform: `rotate(${angle}deg)`,
                      zIndex: 0,
                    }}
                  />
                )}

                {/* Карточка */}
                <div
                  className="relative bg-white rounded-3xl p-8 shadow-2xl shadow-slate-300/50 border border-slate-200/50 transform transition-all duration-700 ease-out opacity-0 translate-y-10 hover:scale-105 animate-fadeIn"
                  style={{ animationDelay: `${delay}ms`, animationFillMode: 'forwards' }}
                >
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-400 to-sky-400 text-white text-sm font-bold px-4 py-1 rounded-full shadow-md">
                    {item.year}
                  </div>

                  <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-sky-500 mb-3">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 mb-5 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {item.achievements.map((a, i) => (
                      <span
                        key={i}
                        className="text-xs font-medium bg-gradient-to-r from-emerald-50 to-sky-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200"
                      >
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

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