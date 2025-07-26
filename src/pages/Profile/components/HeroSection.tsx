// src/components/ProfilePage/profile/HeroSection.tsx
import React, { useEffect, useRef } from 'react';
import { TeamMember } from '@/data/teamData';

interface HeroSectionProps {
  member: TeamMember;
}

interface Bubble {
  angle: number;
  distance: number;
  radius: number;
  speed: number;
  skill: string;
  level: number;
  glowIntensity: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ member }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = Math.min(window.innerWidth, 1200);
    canvas.height = 500;

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Запретная зона под центральный блок
    const forbiddenHalfWidth  = 200; // px
    const forbiddenHalfHeight = 120; // px

    const bubbles: Bubble[] = member.skills.map(
      (skill: { name: string; level: number }, index: number) => ({
        angle: index * (Math.PI / 2.2),
        distance: 160 + index * 35,
        radius: Math.min(55, 38 + skill.level / 3),
        speed: 0.002,
        skill:
          skill.name.length > 12
            ? skill.name.substring(0, 10) + '...'
            : skill.name,
        level: skill.level,
        glowIntensity: 0.7 + Math.random() * 0.3,
      })
    );

    const fitText = (
      ctx: CanvasRenderingContext2D,
      text: string,
      maxWidth: number,
      fontSize: number
    ): string => {
      ctx.font = `bold ${fontSize}px sans-serif`;
      let t = text;
      while (ctx.measureText(t).width > maxWidth && t.length > 1) {
        t = t.slice(0, -1);
      }
      return t === text ? t : t.slice(0, -1) + '…';
    };

    const animate = (): void => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Фоновый градиент
      const bgGradient = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        300
      );
      bgGradient.addColorStop(0, 'rgba(59, 130, 246, 0.05)');
      bgGradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      bubbles.forEach((bubble: Bubble) => {
        bubble.angle += bubble.speed;

// --- ВНУТРИ animate() ----------------------------------------------------
const kRepel = 0; // сила отталкивания (0–1), чем меньше – тем плавнее

let x = centerX + Math.cos(bubble.angle) * bubble.distance;
let y = centerY + Math.sin(bubble.angle) * bubble.distance;

// Вектор от центра запретной зоны до пузыря
const dx = x - centerX;
const dy = y - centerY;

// Расстояние до границы зоны
const limitX = forbiddenHalfWidth + bubble.radius;
const limitY = forbiddenHalfHeight + bubble.radius;

// Мягкое отталкивание по X
if (Math.abs(dx) < limitX) {
  const sign = Math.sign(dx) || 1;
  const targetX = centerX + sign * limitX;
  x += (targetX - x) * kRepel;
}

// Мягкое отталкивание по Y
if (Math.abs(dy) < limitY) {
  const sign = Math.sign(dy) || 1;
  const targetY = centerY + sign * limitY;
  y += (targetY - y) * kRepel;
}

// Ограничение краёв canvas
x = Math.max(bubble.radius + 20, Math.min(canvas.width  - bubble.radius - 20, x));
y = Math.max(bubble.radius + 20, Math.min(canvas.height - bubble.radius - 20, y));

        // Внешнее свечение
        const glowGradient = ctx.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          bubble.radius * 1.5
        );
        glowGradient.addColorStop(0, `rgba(59, 130, 246, ${bubble.glowIntensity})`);
        glowGradient.addColorStop(
          0.7,
          `rgba(147, 51, 234, ${bubble.glowIntensity * 0.5})`
        );
        glowGradient.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.beginPath();
        ctx.arc(x, y, bubble.radius * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = glowGradient;
        ctx.fill();

        // Основной градиент пузырька
        const bubbleGradient = ctx.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          bubble.radius
        );
        bubbleGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        bubbleGradient.addColorStop(0.3, 'rgba(59, 130, 246, 0.8)');
        bubbleGradient.addColorStop(0.7, 'rgba(147, 51, 234, 0.6)');
        bubbleGradient.addColorStop(1, 'rgba(59, 130, 246, 0.3)');
        ctx.beginPath();
        ctx.arc(x, y, bubble.radius, 0, Math.PI * 2);
        ctx.fillStyle = bubbleGradient;
        ctx.fill();

        // Обводка с градиентом
        const strokeGradient = ctx.createRadialGradient(
          x,
          y,
          bubble.radius * 0.8,
          x,
          y,
          bubble.radius
        );
        strokeGradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
        strokeGradient.addColorStop(1, 'rgba(59, 130, 246, 1)');
        ctx.beginPath();
        ctx.arc(x, y, bubble.radius, 0, Math.PI * 2);
        ctx.strokeStyle = strokeGradient;
        ctx.lineWidth = 3;
        ctx.stroke();

        // Внутреннее свечение
        const innerGlow = ctx.createRadialGradient(
          x,
          y,
          0,
          x,
          y,
          bubble.radius * 0.7
        );
        innerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        innerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.beginPath();
        ctx.arc(x, y, bubble.radius * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = innerGlow;
        ctx.fill();

        // Блик
        ctx.beginPath();
        ctx.arc(
          x - bubble.radius * 0.3,
          y - bubble.radius * 0.3,
          bubble.radius * 0.2,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.fill();

        // Текст
        const maxTextWidth = bubble.radius * 1.6;
        const nameFontSize = Math.min(14, bubble.radius / 3.5);
        const levelFontSize = Math.min(12, bubble.radius / 4);

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.shadowColor = 'rgba(0,0,0,0.6)';
        ctx.shadowBlur = 4;

        const skillName = fitText(ctx, bubble.skill, maxTextWidth, nameFontSize);
        ctx.font = `bold ${nameFontSize}px sans-serif`;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(skillName, x, y - 7);

        const levelText = `${bubble.level}%`;
        const levelStr = fitText(ctx, levelText, maxTextWidth, levelFontSize);
        ctx.font = `${levelFontSize}px sans-serif`;
        ctx.fillText(levelStr, x, y + 8);

        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    };

    let animationId: number = requestAnimationFrame(animate);

    const handleResize = (): void => {
      canvas.width = Math.min(window.innerWidth, 1200);
      canvas.height = 500;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [member.skills]);

  return (
    <section className="relative py-32 px-4 overflow-hidden border">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 mx-auto"
        style={{ height: '500px', maxWidth: '1200px' }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center ">
        <div className="relative">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-blue-500 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full opacity-20 animate-pulse"></div>
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-full object-cover relative z-10"
            />
          </div>
        </div>

        <div className="mt-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100 mb-2">
            {member.name}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            @{member.profilePath}
          </p>
          <p className="text-lg text-gray-500">{member.position}</p>
        </div>
      </div>
    </section>
  );
};