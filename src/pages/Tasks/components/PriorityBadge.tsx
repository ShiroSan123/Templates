import React from 'react';

export type Priority = 'low' | 'medium' | 'high' | 'heroic' | 'celestial';

interface PriorityBadgeProps {
  priority: Priority;
  darkMode?: boolean;
}

const map = {
  low: { 
    text: 'Низкий', 
    cls: { 
      light: 'bg-blue-100 text-blue-800',
      dark: 'bg-blue-900/30 text-blue-200'
    }
  },
  medium: { 
    text: 'Средний', 
    cls: { 
      light: 'bg-yellow-100 text-yellow-800',
      dark: 'bg-yellow-900/30 text-yellow-200'
    }
  },
  high: { 
    text: 'Высокий', 
    cls: { 
      light: 'bg-orange-200 text-red-800',
      dark: 'bg-orange-900/30 text-orange-200'
    }
  },
  heroic: { 
    text: 'Героический', 
    cls: { 
      light: 'bg-purple-300/60 text-red-800',
      dark: 'bg-purple-900/50 text-purple-200'
    }
  },
  celestial: { 
    text: 'Небесный', 
    cls: { 
      light: 'text-white bg-neutral-400 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] drop-shadow-[0_0_18px_rgba(255,255,255,0.4)]',
      dark: 'text-white bg-neutral-600 drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] drop-shadow-[0_0_12px_rgba(255,255,255,0.6)] drop-shadow-[0_0_18px_rgba(255,255,255,0.4)]'
    }
  },
} as const;

export const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority, darkMode = false }) => (
  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
    darkMode ? map[priority].cls.dark : map[priority].cls.light
  }`}>
    {map[priority].text}
  </span>
);