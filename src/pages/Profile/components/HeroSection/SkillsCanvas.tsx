// src/components/ProfilePage/components/HeroSection/SkillsCanvas.tsx
import React, { useEffect, useRef } from 'react';
import { useAppContext } from '@/app/AppContext';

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

interface SkillsCanvasProps {
  skills: Array<{ name: string; level: number }>;
}

export const SkillsCanvas: React.FC<SkillsCanvasProps> = ({ skills }) => {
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

    const bubbles: Bubble[] = skills.map((skill, idx) => ({
      angle: (idx / skills.length) * Math.PI * 2,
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
      const words = text.split(' ');
      let lines: string[] = [];
      let current = '';
      ctx.font = `bold ${size}px sans-serif`;
      for (const word of words) {
        const test = current + (current ? ' ' : '') + word;
        if (ctx.measureText(test).width <= maxWidth) current = test;
        else {
          if (current) lines.push(current);
          current = word;
        }
      }
      if (current) lines.push(current);
      const totalHeight = lines.length * (size + 2);
      if (totalHeight <= maxHeight) return { lines, fontSize: size };
      size -= 0.5;
      return { lines: [], fontSize: size };
    };

    const animate = () => {
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      const bg = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 180);
      bg.addColorStop(0, isDark ? 'rgba(59,130,246,0.1)' : 'rgba(59,130,246,0.05)');
      bg.addColorStop(1, 'rgba(59,130,246,0)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cssWidth, cssHeight);

      bubbles.forEach(b => {
        b.angle += b.speed;
        const idealX = centerX + Math.cos(b.angle) * b.distance;
        const idealY = centerY + Math.sin(b.angle) * b.distance;
        b.baseX += (idealX - b.baseX) * 0.05;
        b.baseY += (idealY - b.baseY) * 0.05;
        const x = Math.max(b.width / 2 + 10, Math.min(cssWidth - b.width / 2 - 10, b.baseX));
        const y = Math.max(b.height / 2 + 10, Math.min(cssHeight - b.height / 2 - 10, b.baseY));

        ctx.shadowColor = isDark ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.15)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 4;

        const r = 12;
        ctx.beginPath();
        ctx.roundRect(x - b.width / 2, y - b.height / 2, b.width, b.height, r);
        const grad = ctx.createLinearGradient(x - b.width / 2, y - b.height / 2, x + b.width / 2, y + b.height / 2);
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
        const { lines, fontSize } = fitText(b.skill, b.width - 16, b.height - 16);
        const lineHeight = fontSize + 2;
        const startY = y - ((lines.length - 1) * lineHeight) / 2;
        ctx.font = `bold ${fontSize}px sans-serif`;
        lines.forEach((line, i) => ctx.fillText(line, x, startY + i * lineHeight));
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
  }, [isDark, skills]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 mx-auto pointer-events-none"
      style={{ height: '500px', maxWidth: '1200px' }}
    />
  );
};