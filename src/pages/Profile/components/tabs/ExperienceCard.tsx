// src/components/ProfilePage/profile/tabs/ExperienceCard.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { X, Check, Edit3, Trash2 } from 'lucide-react';
import { TeamMember } from '@/data/teamData';
import { useEditMode } from '../../EditModeContext';

interface ExperienceCardProps {
  exp: TeamMember['experience'][0];
  index: number;
  onSave: (data: TeamMember['experience'][0]) => void;
  onDelete: () => void;
  isEditMode: boolean;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ exp, index, onSave, onDelete, isEditMode }) => {
  const { settings } = useAppContext();
  const { isEditMode: globalEditMode } = useEditMode();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState<TeamMember['experience'][0]>(exp);

  useEffect(() => {
    setTempData(exp);
  }, [exp]);

  useEffect(() => {
    if (!globalEditMode) {
      setIsEditing(false);
    }
  }, [globalEditMode]);

  const handleSave = () => {
    onSave({ ...tempData, id: exp.id });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(exp);
    setIsEditing(false);
  };

  const handleFieldChange = (field: keyof TeamMember['experience'][0], value: string) => {
    setTempData((prev: TeamMember['experience'][0]) => ({ ...prev, [field]: value }));
  };

  const handleClickOutside = (e: MouseEvent) => {
    if (isEditing && !e.composedPath().some(el => 
      (el as HTMLElement).classList?.contains('edit-container')
    )) {
      handleCancel();
    }
  };

  useEffect(() => {
    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing]);

  const startEditing = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isEditMode) return;
    setIsEditing(true);
  };

  if (isEditing) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`relative rounded-2xl p-6 border-2 ${isDark ? 'border-blue-500/50 bg-gray-800/80' : 'border-blue-400 bg-white/80'} backdrop-blur-sm edit-container`}
      >
        {/* Кнопки в левом нижнем углу */}
        <div className="absolute bottom-4 right-4 flex gap-2">
          <button
            onClick={handleSave}
            className="p-2 rounded-full bg-green-500/20 hover:bg-green-500/30 transition-colors"
            title="Сохранить"
          >
            <Check className="w-4 h-4 text-green-400" />
          </button>
          <button
            onClick={handleCancel}
            className="p-2 rounded-full bg-gray-500/20 hover:bg-gray-500/30 transition-colors"
            title="Отмена"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 transition-colors"
            title="Удалить"
          >
            <Trash2 className="w-4 h-4 text-red-400" />
          </button>
        </div>

        <div className="space-y-4 pb-16">
          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>Должность</label>
            <input
              type="text"
              value={tempData.position}
              onChange={(e) => handleFieldChange('position', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>Компания</label>
            <input
              type="text"
              value={tempData.company}
              onChange={(e) => handleFieldChange('company', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>Период</label>
            <input
              type="text"
              value={tempData.period}
              onChange={(e) => handleFieldChange('period', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-blue-300' : 'text-blue-600'}`}>Описание</label>
            <textarea
              value={tempData.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border resize-none ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              rows={3}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 border cursor-pointer ${
        isDark 
          ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600' 
          : 'bg-white border-gray-100 hover:border-gray-200'
      } hover:shadow-xl`}
      onClick={startEditing}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
      
      {/* Кнопка редактирования в левом нижнем углу */}
      {isEditMode && (
        <div className="absolute bottom-4 right-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              startEditing(e);
            }}
            className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
            title="Редактировать"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      )}
      
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{exp.position}</h4>
          <p className={`text-sm font-medium mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{exp.company}</p>
          <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{exp.period}</p>
          <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{exp.description}</p>
        </div>
        
        <div className="ml-4 flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
            {index + 1}
          </div>
        </div>
      </div>
    </motion.div>
  );
};