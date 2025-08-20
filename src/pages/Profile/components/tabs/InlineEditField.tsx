// src/components/ProfilePage/profile/tabs/InlineEditField.tsx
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
  multiline?: boolean;
}

export const InlineEditField: React.FC<InlineEditFieldProps> = ({ 
  value, 
  onSave, 
  onCancel, 
  className, 
  type = 'text', 
  placeholder,
  multiline = false
}) => {
  const [tempValue, setTempValue] = useState(value);
  const [isEditing, setIsEditing] = useState(false);
  const { settings } = useAppContext();
  const { isEditMode } = useEditMode();
  const isDark = settings.darkMode;
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSave = () => {
    onSave(tempValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempValue(value);
    setIsEditing(false);
    onCancel();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const startEditing = () => {
    if (!isEditMode) return;
    setTempValue(value);
    setIsEditing(true);
  };

  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as HTMLElement;
    if (isEditing && !target.closest('.inline-edit-container')) {
      handleCancel();
    }
  };

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing) {
      if (type === 'textarea' ? textareaRef.current : inputRef.current) {
        (type === 'textarea' ? textareaRef : inputRef).current?.focus();
      }
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing, type]);

  // Автоматически выключаем при выходе из режима
  useEffect(() => {
    if (!isEditMode) {
      setIsEditing(false);
    }
  }, [isEditMode]);

  const inputClass = `bg-transparent border-none outline-none text-inherit w-full ${
    isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-600'
  }`;

  const containerClass = `inline-edit-container relative inline-block`;

  if (type === 'textarea' || multiline) {
    return (
      <div className={containerClass}>
        {isEditing ? (
          <div className={`p-3 border-2 rounded-lg ${isDark ? 'border-blue-500/50 bg-gray-700/30' : 'border-blue-400 bg-white/50'} ${className}`}>
            <textarea
              ref={textareaRef}
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              onKeyDown={handleKeyDown}
              className={`${inputClass} resize-none`}
              rows={3}
              placeholder={placeholder}
            />
            <div className="flex gap-2 mt-2 justify-end">
              <button
                onClick={handleSave}
                className="px-2 py-1 bg-green-500 text-white rounded text-xs"
                title="Сохранить"
              >
                ✓
              </button>
              <button
                onClick={handleCancel}
                className="px-2 py-1 bg-gray-500 text-white rounded text-xs"
                title="Отмена"
              >
                ✕
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center group">
            <span className={className}>{value}</span>
            {isEditMode && (
              <button
                onClick={startEditing}
                className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-gray-200/20 hover:bg-blue-500/20"
                title="Редактировать"
              >
                ✏️
              </button>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={containerClass}>
      {isEditing ? (
        <div className={`flex items-center gap-2 p-2 border-2 rounded-lg ${isDark ? 'border-blue-500/50 bg-gray-700/30' : 'border-blue-400 bg-white/50'} ${className}`}>
          <input
            ref={inputRef}
            type="text"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={inputClass}
            placeholder={placeholder}
          />
          <button
            onClick={handleSave}
            className="p-1 text-green-500 hover:text-green-600"
            title="Сохранить"
          >
            ✓
          </button>
          <button
            onClick={handleCancel}
            className="p-1 text-red-500 hover:text-red-600"
            title="Отмена"
          >
            ✕
          </button>
        </div>
      ) : (
        <div className="flex items-center group">
          <span className={className}>{value}</span>
          {isEditMode && (
            <button
              onClick={startEditing}
              className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-gray-200/20 hover:bg-blue-500/20"
              title="Редактировать"
            >
              ✏️
            </button>
          )}
        </div>
      )}
    </div>
  );
};