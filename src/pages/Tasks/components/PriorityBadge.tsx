import React from 'react';

export type Priority = 'low' | 'medium' | 'high';

const map = {
  low: { text: 'Низкий', cls: 'bg-blue-100 text-blue-800' },
  medium: { text: 'Средний', cls: 'bg-yellow-100 text-yellow-800' },
  high: { text: 'Высокий', cls: 'bg-red-100 text-red-800' },
} as const;

export const PriorityBadge: React.FC<{ priority: Priority }> = ({ priority }) => (
  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${map[priority].cls}`}>{map[priority].text}</span>
);