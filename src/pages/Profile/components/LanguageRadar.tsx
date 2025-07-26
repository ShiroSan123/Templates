// src/components/ProfilePage/profile/LanguageRadar.tsx
import React, { useEffect, useRef } from 'react';
import { TeamMember } from '@/data/teamData';

interface LanguageRadarProps {
  member: TeamMember;
}

export const LanguageRadar: React.FC<LanguageRadarProps> = ({ member }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 400;
    canvas.height = 400;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxRadius = 130;

    // Статичные языки программирования
    const languages = [
      { name: "JavaScript", value: 85 },
      { name: "TypeScript", value: 90 },
      { name: "Python", value: 75 },
      { name: "SQL", value: 80 },
      { name: "Bash", value: 70 },
    ];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Нейтральный фон
    ctx.fillStyle = 'rgba(59, 130, 246, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const numSides = languages.length;
    const angleStep = (Math.PI * 2) / numSides;

    // Сетка
    for (let i = 1; i <= 5; i++) {
      ctx.beginPath();
      ctx.strokeStyle = `rgba(100, 116, 139, ${0.1 * i})`;
      ctx.lineWidth = 1;
      
      for (let j = 0; j < numSides; j++) {
        const angle = j * angleStep;
        const x = centerX + Math.cos(angle) * (maxRadius * i / 5);
        const y = centerY + Math.sin(angle) * (maxRadius * i / 5);
        
        if (j === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();
    }

    // Оси
    for (let i = 0; i < numSides; i++) {
      const angle = i * angleStep;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(
        centerX + Math.cos(angle) * maxRadius,
        centerY + Math.sin(angle) * maxRadius
      );
      ctx.strokeStyle = 'rgba(100, 116, 139, 0.3)';
      ctx.stroke();

      // Подписи
      const labelX = centerX + Math.cos(angle) * (maxRadius + 25);
      const labelY = centerY + Math.sin(angle) * (maxRadius + 25);
      
      ctx.fillStyle = '#64748b';
      ctx.font = 'bold 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(languages[i].name, labelX, labelY);
    }

    // Данные
    ctx.beginPath();
    const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, maxRadius);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.8)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.3)');
    
    languages.forEach((lang, i) => {
      const angle = i * angleStep;
      const value = lang.value / 100;
      const x = centerX + Math.cos(angle) * (maxRadius * value);
      const y = centerY + Math.sin(angle) * (maxRadius * value);
      
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Точки на вершинах
    languages.forEach((lang, i) => {
      const angle = i * angleStep;
      const value = lang.value / 100;
      const x = centerX + Math.cos(angle) * (maxRadius * value);
      const y = centerY + Math.sin(angle) * (maxRadius * value);
      
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#3b82f6';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Значения в центре
    languages.forEach((lang, i) => {
      const angle = i * angleStep;
      const value = lang.value / 100;
      const x = centerX + Math.cos(angle) * (maxRadius * value * 0.7);
      const y = centerY + Math.sin(angle) * (maxRadius * value * 0.7);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${lang.value}%`, x, y);
    });

  }, []);

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-700 dark:text-gray-300">
          Языки программирования
        </h2>
        
        <div className="flex justify-center">
          <canvas 
            ref={canvasRef} 
            width={400} 
            height={400}
            className="rounded-lg bg-white dark:bg-gray-800 shadow-lg"
          />
        </div>
        
        <div className="mt-6 flex justify-center">
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {["JavaScript", "TypeScript", "Python", "SQL", "Bash"].map((lang) => (
              <div key={lang} className="bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2 text-center">
                <span className="text-gray-700 dark:text-gray-300 text-sm">{lang}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};