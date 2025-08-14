// src/components/ProfilePage/profile/tabs/EducationCard.tsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/app/AppContext';
import { X, Edit3, Trash2 } from 'lucide-react';
import { InlineEditField } from './InlineEditField';
import { TeamMember } from '@/data/teamData';

interface EducationCardProps {
  edu: TeamMember['education'][0];
  onSave: (data: TeamMember['education'][0]) => void;
  onDelete: () => void;
  isEditMode: boolean;
}

export const EducationCard: React.FC<EducationCardProps> = ({ edu, onSave, onDelete, isEditMode }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isEditing, setIsEditing] = useState(false);
  const [tempData, setTempData] = useState<TeamMember['education'][0]>(edu);

  useEffect(() => {
    setTempData(edu);
  }, [edu]);

  const handleSave = () => {
    onSave({ ...tempData, id: edu.id });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempData(edu);
    setIsEditing(false);
  };

  const handleFieldChange = (field: keyof TeamMember['education'][0], value: string) => {
    setTempData((prev: TeamMember['education'][0]) => ({ ...prev, [field]: value }));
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
      className={`relative rounded-2xl p-6 shadow-lg transition-all duration-300 ${
        isDark 
          ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50' 
          : 'bg-gradient-to-br from-gray-50 to-gray-100'
      }`}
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
      
      <div className="flex items-center">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center mr-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <div className="edit-container">
          {isEditing ? (
            <div className="space-y-3">
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Степень</label>
                <InlineEditField
                  value={tempData.degree}
                  onSave={(value) => handleFieldChange('degree', value)}
                  onCancel={handleCancel}
                  placeholder="Степень"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>Учебное заведение</label>
                <InlineEditField
                  value={tempData.institution}
                  onSave={(value) => handleFieldChange('institution', value)}
                  onCancel={handleCancel}
                  placeholder="Учебное заведение"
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
              <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h4>
              <p className={`font-medium mt-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{edu.institution}</p>
              <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{edu.period}</p>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
};