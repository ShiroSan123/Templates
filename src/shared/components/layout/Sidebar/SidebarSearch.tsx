// src/components/Sidebar/SidebarSearch.tsx
import React, { useCallback, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline';

interface Props {
  value: string;
  onChange: (next: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  isFocused: boolean;
}

export const SidebarSearch: React.FC<Props> = ({
  value,
  onChange,
  onFocus,
  onBlur,
  isFocused,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const clear = useCallback(() => onChange(''), [onChange]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onChange('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [onChange]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="relative mb-4"
    >
      <MagnifyingGlassIcon
        className={`
          absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 pointer-events-none transition-colors
          ${isFocused ? 'text-[var(--color-sidebar-accent)]' : 'text-[var(--color-sidebar-text-subtle)]'}
        `}
      />
      <input
        type="text"
        placeholder="Поиск..."
        className={`
          w-full pl-10 pr-8 py-2 rounded-xl border transition-all duration-300 ease-in-out
          bg-[var(--color-sidebar-bg)]
          text-[var(--color-sidebar-text)]
          border-[var(--color-sidebar-border)]
          placeholder-[var(--color-sidebar-text-subtle)]
          focus:border-[var(--color-sidebar-accent)]
          focus:ring-2 focus:ring-[var(--color-sidebar-accent)]/30
          focus:outline-none
        `}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
      />
      {value && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={clear}
          className={`
            absolute inset-y-0 right-0 pr-3 flex items-center
            text-[var(--color-sidebar-text-subtle)] hover:text-[var(--color-sidebar-text)]
          `}
          aria-label="Очистить поиск"
        >
          <XMarkIcon className="h-5 w-5" />
        </motion.button>
      )}
    </motion.div>
  );
};