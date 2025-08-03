// src/components/ProfilePage/profile/LanguageRadar.tsx
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';

interface LanguageRadarProps {
  member: TeamMember;
}

type Lang = { name: string; value: number };

export const LanguageRadar: React.FC<LanguageRadarProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  const size = 420;
  const center = size / 2;
  const maxR = 140;
  const languages: Lang[] = useMemo(
    () => [
      { name: 'JavaScript', value: 85 },
      { name: 'TypeScript', value: 90 },
      { name: 'Python', value: 75 },
      { name: 'SQL', value: 80 },
      { name: 'Bash', value: 70 },
    ],
    []
  );
  const sides = languages.length;
  const angleStep = (Math.PI * 2) / sides;

  const colors = {
    bg: isDark ? 'rgba(15,23,42,.1)' : 'rgba(15,23,42,.02)',
    grid: isDark ? 'rgba(148,163,184,.3)' : 'rgba(100,116,139,.2)',
    axis: isDark ? 'rgba(148,163,184,.5)' : 'rgba(100,116,139,.35)',
    label: isDark ? '#94a3b8' : '#64748b',
    fill: isDark ? 'rgba(59,130,246,.35)' : 'rgba(59,130,246,.45)',
    stroke: isDark ? '#3b82f6' : '#3b82f6',
    highlight: '#f97316',
  };

  useEffect(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;

    let frame: number;
    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, size, size);

      for (let i = 1; i <= 5; i++) {
        ctx.beginPath();
        ctx.strokeStyle = colors.grid;
        ctx.lineWidth = 1;
        for (let j = 0; j < sides; j++) {
          const ang = j * angleStep;
          const r = (maxR * i) / 5;
          const x = center + Math.cos(ang - Math.PI / 2) * r;
          const y = center + Math.sin(ang - Math.PI / 2) * r;
          j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      languages.forEach((lang, i) => {
        const ang = i * angleStep - Math.PI / 2;
        const isActive = hovered === lang.name;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.lineTo(center + Math.cos(ang) * maxR, center + Math.sin(ang) * maxR);
        ctx.strokeStyle = isActive ? colors.highlight : colors.axis;
        ctx.lineWidth = isActive ? 2.5 : 1;
        ctx.stroke();

        ctx.fillStyle = isActive ? colors.highlight : colors.label;
        ctx.font = `bold ${isActive ? '15px' : '13px'} Inter`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const lx = center + Math.cos(ang) * (maxR + 28);
        const ly = center + Math.sin(ang) * (maxR + 28);
        ctx.fillText(lang.name, lx, ly);
      });

      ctx.beginPath();
      languages.forEach((lang, i) => {
        const ang = i * angleStep - Math.PI / 2;
        const r = maxR * (lang.value / 100);
        const x = center + Math.cos(ang) * r;
        const y = center + Math.sin(ang) * r;
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = colors.fill;
      ctx.fill();
      ctx.strokeStyle = colors.stroke;
      ctx.lineWidth = 2;
      ctx.stroke();

      if (hovered) {
        const idx = languages.findIndex((l) => l.name === hovered);
        const ang = idx * angleStep - Math.PI / 2;
        const nextAng = (idx + 1) * angleStep - Math.PI / 2;
        const r = maxR * (languages[idx].value / 100);

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.arc(center, center, r + 25, ang, nextAng, false);
        ctx.closePath();
        ctx.clip();

        const g = ctx.createRadialGradient(center, center, 0, center, center, r + 25);
        g.addColorStop(0, `${colors.highlight}33`);
        g.addColorStop(1, `${colors.highlight}00`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
        ctx.restore();
      }

      languages.forEach((lang, i) => {
        const ang = i * angleStep - Math.PI / 2;
        const r = maxR * (lang.value / 100);
        const x = center + Math.cos(ang) * r;
        const y = center + Math.sin(ang) * r;
        const isActive = hovered === lang.name;

        ctx.beginPath();
        ctx.arc(x, y, isActive ? 7 : 5, 0, Math.PI * 2);
        ctx.fillStyle = isActive ? colors.highlight : colors.stroke;
        ctx.fill();
        ctx.strokeStyle = isDark ? '#1e293b' : '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = isActive ? colors.highlight : isDark ? '#e2e8f0' : '#fff';
        ctx.font = `bold ${isActive ? 13 : 11}px Inter`;
        ctx.textAlign = 'center';
        ctx.fillText(`${lang.value}%`, x, y - 14);
      });

      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [hovered, languages, colors, isDark]);

  return (
    <section className={`py-20 ${isDark ? 'bg-transparent' : 'bg-transparent'}`}>
      <div className="max-w-6xl mx-auto px-4">
        <h2 className={`text-4xl font-bold text-center mb-2 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
          Языки программирования
        </h2>
        <p className={`text-center mb-12 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Наведите на пункт справа — сектор подсветится
        </p>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-12">
          <canvas
            ref={canvasRef}
            width={size}
            height={size}
            className={`rounded-2xl backdrop-blur-lg shadow-2xl ${isDark ? 'bg-slate-800/40 border-slate-700' : 'bg-white/40 border-slate-200'}`}
          />

          <div className="flex flex-col gap-3 w-64">
            {languages.map((lang) => (
              <button
                key={lang.name}
                onMouseEnter={() => setHovered(lang.name)}
                onMouseLeave={() => setHovered(null)}
                className={`group flex items-center gap-4 p-4 rounded-xl transition-all duration-300 
                  ${hovered === lang.name
                    ? 'bg-orange-400/20 dark:bg-orange-500/30 scale-105 shadow-lg'
                    : isDark
                    ? 'bg-slate-700/50 backdrop-blur-md hover:shadow-md'
                    : 'bg-white/60 backdrop-blur-md hover:shadow-md'}`}
              >
                <span
                  className={`w-4 h-4 rounded-full transition-transform duration-300 
                    ${hovered === lang.name ? 'scale-125' : ''}`}
                  style={{
                    background:
                      hovered === lang.name
                        ? colors.highlight
                        : colors.stroke,
                  }}
                />
                <div>
                  <p className={`font-semibold ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>{lang.name}</p>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{lang.value}%</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};