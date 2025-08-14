// src/components/ProfilePage/components/HeroSection/EditableField.tsx
// Замените весь компонент на:

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../../EditModeContext';

export type EditableFields = 'name' | 'profilePath' | 'position';

interface EditableFieldProps {
  field: EditableFields;
  value: string;
  className: string;
  tag?: 'h1' | 'p';
  isEditing: boolean;
  setEditingField: (field: EditableFields | null) => void;
}

const CheckIcon = () => (
  <svg className="w-4 h-4 text-gray-500 hover:text-green-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-4 h-4 text-gray-500 hover:text-red-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const EditIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
  </svg>
);

export const EditableField: React.FC<EditableFieldProps> = ({
  field,
  value,
  className,
  tag = 'h1',
  isEditing,
  setEditingField
}) => {
  const { settings } = useAppContext();
  const { isEditMode, editedMember, setEditedMember } = useEditMode();
  const isDark = settings.darkMode;
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    const cleanValue = field === 'profilePath' ? tempValue.replace('@', '') : tempValue;
    
    // Обновляем editedMember напрямую
    const currentMember = editedMember || {
      id: "1",
      name: "Харлампьев Ренат",
      position: "Fullstack developer",
      description: "Основатель компании...",
      image: "/images/team/renat.jpg",
      profilePath: "ShiruiSan",
      socialLinks: {},
      skills: [],
      experience: [],
      education: [],
      roadmap: [],
      contact: []
    };
    
    const updatedMember = {
      ...currentMember,
      [field]: cleanValue
    };
    
    setEditedMember(updatedMember);
    setEditingField(null);
  };

  const handleCancel = () => {
    setTempValue(value);
    setEditingField(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const startEditing = () => {
    setTempValue(value);
    setEditingField(field);
  };

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  return (
    <div className="relative inline-flex items-center">
      {isEditing ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="edit-field-container flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-lg px-3 py-1 border border-gray-300/30"
        >
          <input
            ref={inputRef}
            type="text"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onKeyDown={handleKeyDown}
            className={`bg-transparent border-none outline-none text-inherit min-w-[120px] ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-600'}`}
          />
          <div className="flex items-center gap-1">
            <button 
              onClick={handleSave} 
              className="p-1 rounded hover:bg-gray-200/20 transition-colors"
              title="Сохранить"
            >
              <CheckIcon />
            </button>
            <button 
              onClick={handleCancel} 
              className="p-1 rounded hover:bg-gray-200/20 transition-colors"
              title="Отмена"
            >
              <CloseIcon />
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="flex items-center gap-2">
          {React.createElement(tag, { className: `${className} transition-all duration-200` }, value)}
          {isEditMode && (
            <button
              onClick={startEditing}
              className="opacity-100 transition-opacity p-1.5 rounded-full bg-gray-200/20 hover:bg-blue-500/20 backdrop-blur-sm"
              aria-label="Редактировать"
            >
              <EditIcon />
            </button>
          )}
        </div>
      )}
    </div>
  );
};