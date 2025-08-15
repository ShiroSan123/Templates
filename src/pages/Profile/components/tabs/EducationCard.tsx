// src/components/ProfilePage/profile/tabs/EducationCard.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { X, Check, Edit3, Trash2 } from 'lucide-react';
import { TeamMember } from '@/data/teamData';
import { useEditMode } from '../../EditModeContext';

interface EducationCardProps {
  edu: TeamMember['education'][0];
  onSave: (data: TeamMember['education'][0]) => void;
  onDelete: () => void;
  isEditMode: boolean;
}

export const EducationCard: React.FC<EducationCardProps> = ({ edu, onSave, onDelete, isEditMode }) => {
  const { settings } = useAppContext();
  const { isEditMode: globalEditMode } = useEditMode();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState<TeamMember['education'][0]>(edu);

  useEffect(() => {
    setTempData(edu);
  }, [edu]);

  useEffect(() => {
    if (!globalEditMode) {
      setIsEditing(false);
    }
  }, [globalEditMode]);

  const handleSave = () => {
    onSave({ ...tempData, id: edu.id });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(edu);
    setIsEditing(false);
  };

  const handleFieldChange = (field: keyof TeamMember['education'][0], value: string) => {
    setTempData(prev => ({ ...prev, [field]: value }));
  };

  const startEditing = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isEditMode) return;
    setIsEditing(true);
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

  if (isEditing) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className={`relative rounded-2xl p-6 ${isDark ? 'border-purple-500/50 bg-gray-800/80' : 'border-purple-400 bg-white/80'} backdrop-blur-sm edit-container`}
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
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>Степень</label>
            <input
              type="text"
              value={tempData.degree}
              onChange={(e) => handleFieldChange('degree', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-purple-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>Учебное заведение</label>
            <input
              type="text"
              value={tempData.institution}
              onChange={(e) => handleFieldChange('institution', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-purple-500`}
            />
          </div>

          <div>
            <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-purple-300' : 'text-purple-600'}`}>Период</label>
            <input
              type="text"
              value={tempData.period}
              onChange={(e) => handleFieldChange('period', e.target.value)}
              className={`w-full px-3 py-2 rounded-lg border ${isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-purple-500`}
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
      className={`relative rounded-2xl p-6 shadow-lg transition-all duration-300 cursor-pointer ${
        isDark 
          ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50' 
          : 'bg-gradient-to-br from-gray-50 to-gray-100'
      } hover:shadow-xl`}
      onClick={startEditing}
    >
      <div className="flex items-center">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center mr-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <div className="flex-1">
          {isEditMode && (
            <div className="absolute bottom-4 right-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  startEditing(e);
                }}
                className="p-2 rounded-full bg-purple-500/20 hover:bg-purple-500/30 transition-colors"
                title="Редактировать"
              >
                <Edit3 className="w-4 h-4" />
              </button>
            </div>
          )}
          <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h4>
          <p className={`font-medium mt-1 ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>{edu.institution}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{edu.period}</p>
        </div>
      </div>
    </motion.div>
  );
};