// src/components/ProfilePage/profile/HeroSection.tsx
import React, { useEffect, useRef } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';

interface HeroSectionProps {
  member: TeamMember;
}

interface Bubble {
  angle: number;
  distance: number;
  width: number;
  height: number;
  speed: number;
  skill: string;
  baseX: number;
  baseY: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ member }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const cssWidth = Math.min(window.innerWidth, 1200);
    const cssHeight = 500;
    canvas.width = cssWidth * dpr;
    canvas.height = cssHeight * dpr;
    canvas.style.width = cssWidth + 'px';
    canvas.style.height = cssHeight + 'px';
    ctx.scale(dpr, dpr);

    const centerX = cssWidth / 2;
    const centerY = cssHeight / 2;

    const bubbles: Bubble[] = member.skills.map((skill, idx) => ({
      angle: (idx / member.skills.length) * Math.PI * 2,
      distance: 160 + idx * 30,
      width: 140,
      height: 56,
      speed: 0.0008 + Math.random() * 0.0004,
      skill: skill.name,
      baseX: 0,
      baseY: 0,
    }));

    const fitText = (
      text: string,
      maxWidth: number,
      maxHeight: number
    ): { lines: string[]; fontSize: number } => {
      let size = 14;
      ctx.font = `${size}px sans-serif`;
      const words = text.split(' ');
      let lines: string[] = [];
      let current = '';

      while (size > 8) {
        lines = [];
        current = '';
        ctx.font = `bold ${size}px sans-serif`;
        for (const word of words) {
          const test = current + (current ? ' ' : '') + word;
          if (ctx.measureText(test).width <= maxWidth) {
            current = test;
          } else {
            if (current) lines.push(current);
            current = word;
          }
        }
        if (current) lines.push(current);
        const totalHeight = lines.length * (size + 2);
        if (totalHeight <= maxHeight) break;
        size -= 0.5;
      }
      return { lines, fontSize: size };
    };

    const animate = () => {
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const bg = ctx.createRadialGradient(
        centerX,
        centerY,
        0,
        centerX,
        centerY,
        300
      );
      bg.addColorStop(0, isDark ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.05)');
      bg.addColorStop(1, 'rgba(59,130,246,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      bubbles.forEach((b) => {
        b.angle += b.speed;
        const idealX = centerX + Math.cos(b.angle) * b.distance;
        const idealY = centerY + Math.sin(b.angle) * b.distance;

        b.baseX += (idealX - b.baseX) * 0.05;
        b.baseY += (idealY - b.baseY) * 0.05;

        const x = Math.max(
          b.width / 2 + 10,
          Math.min(cssWidth - b.width / 2 - 10, b.baseX)
        );
        const y = Math.max(
          b.height / 2 + 10,
          Math.min(cssHeight - b.height / 2 - 10, b.baseY)
        );

        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.15)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;

        const r = 12;
        ctx.beginPath();
        ctx.roundRect(x - b.width / 2, y - b.height / 2, b.width, b.height, r);
        const grad = ctx.createLinearGradient(
          x - b.width / 2,
          y - b.height / 2,
          x + b.width / 2,
          y + b.height / 2
        );
        grad.addColorStop(0, isDark ? '#1e40af' : '#3b82f6');
        grad.addColorStop(1, isDark ? '#1e3a8a' : '#1d4ed8');
        ctx.fillStyle = grad;
        ctx.fill();

        ctx.shadowColor = 'transparent';
        ctx.strokeStyle = isDark ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fff';
        const { lines, fontSize } = fitText(
          b.skill,
          b.width - 16,
          b.height - 16
        );
        const lineHeight = fontSize + 2;
        const startY = y - ((lines.length - 1) * lineHeight) / 2;
        ctx.font = `bold ${fontSize}px sans-serif`;
        lines.forEach((line, i) => {
          ctx.fillText(line, x, startY + i * lineHeight);
        });
      });

      requestAnimationFrame(animate);
    };

    animate();

    const onResize = () => {
      const w = Math.min(window.innerWidth, 1200);
      canvas.width = w * dpr;
      canvas.height = cssHeight * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = cssHeight + 'px';
      ctx.scale(dpr, dpr);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [member.skills, isDark]);

  return (
    <section className="relative py-32 px-4 overflow-hidden border-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 mx-auto pointer-events-none"
        style={{ height: '500px', maxWidth: '1200px' }}
      />

      <div className="relative z-10 flex flex-col items-center justify-center">
        <div className={`w-48 h-48 rounded-full overflow-hidden border-4 ${isDark ? 'border-blue-400' : 'border-blue-500'} shadow-xl`}>
          <img
            src={member.image}
            alt={member.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="mt-8 text-center">
          <h1 className={`text-4xl font-bold ${isDark ? 'text-gray-100' : 'text-gray-800'}`}>
            {member.name}
          </h1>
          <p className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>
            @{member.profilePath}
          </p>
          <p className={`text-lg ${isDark ? 'text-gray-500' : 'text-gray-500'} mt-1`}>{member.position}</p>
        </div>
      </div>
    </section>
  );
};