import React from 'react';

export type Priority = 'low' | 'medium' | 'high' | 'heroic' | 'celestial';

const map = {
  low: { text: 'Низкий', cls: 'bg-blue-100 text-blue-800' },
  medium: { text: 'Средний', cls: 'bg-yellow-100 text-yellow-800' },
  high: { text: 'Высокий', cls: 'bg-orange-200 text-red-800' },
	heroic: { text: 'Героический', cls: 'bg-purple-300/60 text-red-800' },
	celestial: { text: 'Небесный', cls: 'text-white bg-neutral-400 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] drop-shadow-[0_0_18px_rgba(255,255,255,0.4)]'},
} as const;

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => (
  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[priority].cls}`}>{map[priority].text}</span>
);