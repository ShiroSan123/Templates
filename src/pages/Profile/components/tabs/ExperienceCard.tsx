// src/components/ProfilePage/profile/tabs/ExperienceCard.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { X, Edit3, Trash2 } from 'lucide-react';
import { InlineEditField } from './InlineEditField';
import { TeamMember } from '@/data/teamData';

interface ExperienceCardProps {
  exp: TeamMember['experience'][0];
  index: number;
  onSave: (data: TeamMember['experience'][0]) => void;
  onDelete: () => void;
  isEditMode: boolean;
}

export const ExperienceCard: React.FC<ExperienceCardProps> = ({ exp, index, onSave, onDelete, isEditMode }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState<TeamMember['experience'][0]>(exp);

  useEffect(() => {
    setTempData(exp);
  }, [exp]);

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

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (isEditing && !e.composedPath().some(el => 
        (el as HTMLElement).classList?.contains('edit-container')
      )) {
        handleCancel();
      }
    };

    if (isEditing) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isEditing, handleCancel]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 border ${
        isDark 
          ? 'bg-gray-800/50 border-gray-700 hover:border-gray-600' 
          : 'bg-white border-gray-100 hover:border-gray-200'
      } hover:shadow-xl`}
    >
      <div className="absolute top-4 right-4 flex gap-2">
        {isEditMode && (
          <>
            <button
              onClick={isEditing ? handleCancel : () => setIsEditing(true)}
              className="p-2 rounded-full bg-blue-500/20 hover:bg-blue-500/30 transition-colors"
            >
              {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
            </button>
            <button
              onClick={onDelete}
              className="p-2 rounded-full bg-red-500/20 hover:bg-red-500/30 transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </button>
          </>
        )}
      </div>
      
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
      
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="edit-container">
            {isEditing ? (
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Должность</label>
                  <InlineEditField
                    value={tempData.position}
                    onSave={(value) => handleFieldChange('position', value)}
                    onCancel={handleCancel}
                    placeholder="Должность"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Компания</label>
                  <InlineEditField
                    value={tempData.company}
                    onSave={(value) => handleFieldChange('company', value)}
                    onCancel={handleCancel}
                    placeholder="Компания"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Период</label>
                  <InlineEditField
                    value={tempData.period}
                    onSave={(value) => handleFieldChange('period', value)}
                    onCancel={handleCancel}
                    placeholder="Период"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Описание</label>
                  <InlineEditField
                    value={tempData.description}
                    onSave={(value) => handleFieldChange('description', value)}
                    onCancel={handleCancel}
                    type="textarea"
                    placeholder="Описание"
                  />
                </div>
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={handleSave}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                  >
                    Сохранить
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-4 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{exp.position}</h4>
                <p className={`text-sm font-medium mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{exp.company}</p>
                <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{exp.period}</p>
                <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{exp.description}</p>
              </>
            )}
          </div>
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