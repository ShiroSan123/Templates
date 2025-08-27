// src/components/ProfilePage/profile/LanguageRadar.tsx
import React, { useEffect, useRef, useState, useMemo } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';

type Lang = { name: string; value: number };

interface LanguageRadarProps {
  member: TeamMember; // не используем, но оставляем для совместимости
}

export const LanguageRadar: React.FC<LanguageRadarProps> = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  /* 1. Данные */
  const languages: Lang[] = useMemo(
    () => [
      { name: 'JavaScript', value: 85 },
      { name: 'TypeScript', value: 90 },
      { name: 'Python', value: 75 },
      { name: 'SQL', value: 80 },
      { name: 'Bash', value: 70 },
      { name: 'Go', value: 65 },
      { name: 'Rust', value: 60 },
      { name: 'C#', value: 55 },
    ],
    []
  );

  /* 2. Пагинация легенды */
  const PAGE_SIZE = 5;
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(languages.length / PAGE_SIZE);
  const legendChunk = languages.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  /* 3. Canvas параметры */
  const logicalSize = 480;
  const dpr = 2;
  const renderSize = logicalSize * dpr;
  const center = logicalSize / 2;
  const maxR = 160;
  const sides = languages.length;
  const angleStep = (Math.PI * 2) / sides;

  const colors = {
    grid: isDark ? '#47556960' : '#d1d5db',
    axis: isDark ? '#94a3b8' : '#4b5563',
    label: isDark ? '#e5e7eb' : '#111827',
    fill: isDark ? 'rgba(59,130,246,0.35)' : 'rgba(59,130,246,0.30)',
    stroke: isDark ? '#60a5fa' : '#2563eb',
    highlight: '#f97316',
    bg: 'transparent',
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = renderSize;
    canvas.height = renderSize;
    canvas.style.width = '100%';
    canvas.style.height = `${logicalSize}px`;
    canvas.style.maxWidth = '480px';
    canvas.style.imageRendering = 'crisp-edges';
    ctx.scale(dpr, dpr);

    let frame: number;
    const draw = () => {
      ctx.clearRect(0, 0, logicalSize, logicalSize);

      /* сетка */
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

      /* оси + подписи */
      languages.forEach((lang, i) => {
        const ang = i * angleStep - Math.PI / 2;
        const isActive = hovered === lang.name;

        ctx.beginPath();
        ctx.moveTo(center, center);
        ctx.lineTo(center + Math.cos(ang) * maxR, center + Math.sin(ang) * maxR);
        ctx.strokeStyle = isActive ? colors.highlight : colors.axis;
        ctx.lineWidth = isActive ? 2.5 : 1;
        ctx.stroke();

        const labelOffset = maxR + 34;
        const lx = center + Math.cos(ang) * labelOffset;
        const ly = center + Math.sin(ang) * labelOffset;
        ctx.font = `bold ${isActive ? 15 : 13}px Inter`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isActive ? colors.highlight : colors.label;
        ctx.fillText(lang.name, lx, ly);
      });

      /* полигон */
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
      ctx.lineWidth = 2.5;
      ctx.stroke();

      /* точки */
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
        ctx.strokeStyle = isDark ? '#111827' : '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      frame = requestAnimationFrame(draw);
    };
    draw();

    const onResize = () => {
      const w = Math.min(window.innerWidth, 480);
      canvas.width = w * dpr;
      canvas.height = logicalSize * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = logicalSize + 'px';
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(frame);
    };
  }, [hovered, languages, colors]);

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2
          className={`text-4xl font-bold text-center mb-2 ${
            isDark ? 'text-slate-100' : 'text-slate-800'
          }`}
        >
          Языки программирования
        </h2>
        <p className={`text-center mb-8 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          Наведите на пункт справа — сектор подсветится
        </p>

        {/* контейнер: диаграмма + легенда в ряд */}
        <div className="flex flex-col lg:flex-row items-start gap-8 justify-center">
          {/* диаграмма */}
          <div className="flex-shrink-0">
            <canvas
              ref={canvasRef}
              className="w-full max-w-[480px] mx-auto rounded-2xl shadow-2xl"
            />
          </div>

          {/* легенда */}
          <div
            className={`
              lg:w-64 w-full flex-shrink-0
              ${isDark ? 'bg-slate-800/50' : 'bg-white/60'}
              backdrop-blur-md rounded-xl shadow-md p-6
            `}
          >
            <h3 className={`font-bold mb-3 ${isDark ? 'text-slate-100' : 'text-slate-800'}`}>
              Легенда
            </h3>

            <div className="space-y-3">
              {legendChunk.map((lang) => (
                <button
                  key={lang.name}
                  onMouseEnter={() => setHovered(lang.name)}
                  onMouseLeave={() => setHovered(null)}
                  className={`
                    flex items-center gap-3 w-full p-2 rounded-lg transition-all
                    ${hovered === lang.name
                      ? 'bg-orange-400/20 dark:bg-orange-500/30 scale-105'
                      : 'hover:bg-gray-200/30 dark:hover:bg-slate-700/50'
                    }
                  `}
                >
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: hovered === lang.name ? colors.highlight : colors.stroke,
                    }}
                  />
                  <span className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-gray-700'}`}>
                    {lang.name} — {lang.value}%
                  </span>
                </button>
              ))}
            </div>

            {/* кнопки страниц */}
            {totalPages > 1 && (
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  className={`
                    px-3 py-1 rounded text-sm font-medium disabled:opacity-40
                    ${isDark
                      ? 'text-slate-300 bg-slate-700 hover:bg-slate-600'
                      : 'text-gray-700 bg-gray-200 hover:bg-gray-300'
                    }
                  `}
                >
                  ‹ Назад
                </button>
                <span className={`text-sm ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>
                  {page + 1} / {totalPages}
                </span>
                <button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page === totalPages - 1}
                  className={`
                    px-3 py-1 rounded text-sm font-medium disabled:opacity-40
                    ${isDark
                      ? 'text-slate-300 bg-slate-700 hover:bg-slate-600'
                      : 'text-gray-700 bg-gray-200 hover:bg-gray-300'
                    }
                  `}
                >
                  Вперёд ›
                </button>
              </div>
            )}
          </div>
        </div>

        {/* сводка без "среднего уровня" */}
        <div className="mt-8 text-center">
          <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Всего языков: <span className="font-semibold">{languages.length}</span>
          </p>
        </div>
      </div>
    </section>
  );
};