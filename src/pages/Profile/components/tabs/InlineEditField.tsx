// src/components/ProfilePage/profile/tabs/InlineEditField.tsx
// Замените компонент на:

import React, { useState, useEffect, useRef } from 'react';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../../EditModeContext';

interface InlineEditFieldProps {
  value: string;
  onSave: (value: string) => void;
  onCancel: () => void;
  className?: string;
  type?: 'text' | 'textarea';
  placeholder?: string;
}

export const InlineEditField: React.FC<InlineEditFieldProps> = ({ 
  value, 
  onSave, 
  onCancel, 
  className, 
  type = 'text', 
  placeholder 
}) => {
  const [tempValue, setTempValue] = useState(value);
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  const handleSave = () => {
    onSave(tempValue);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && type === 'text') {
      handleSave();
    } else if (e.key === 'Escape') {
      onCancel();
    }
  };

  const inputClass = `bg-transparent border-none outline-none text-inherit w-full ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-600'}`;

  if (type === 'textarea') {
    return (
      <textarea
        ref={inputRef as any}
        value={tempValue}
        onChange={(e) => setTempValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className={`${inputClass} resize-none p-3 border-2 rounded-lg ${isDark ? 'border-blue-500/50 bg-gray-700/30' : 'border-blue-400 bg-white/50'} ${className}`}
        rows={3}
        placeholder={placeholder}
      />
    );
  }

  return (
    <input
      ref={inputRef}
      type="text"
      value={tempValue}
      onChange={(e) => setTempValue(e.target.value)}
      onKeyDown={handleKeyDown}
      className={`${inputClass} p-2 border-2 rounded-lg ${isDark ? 'border-blue-500/50 bg-gray-700/30' : 'border-blue-400 bg-white/50'} ${className}`}
      placeholder={placeholder}
    />
  );
};