// src/components/ProfilePage/components/EditModeToggle.tsx
import React, { useState } from 'react';
import { useEditMode } from '../EditModeContext';
import { useAppContext } from '@/app/AppContext';

export const EditModeToggle: React.FC = () => {
  const { isEditMode, setIsEditMode } = useEditMode();
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed top-6 right-6 z-50">
      <button
        onClick={() => setIsEditMode(!isEditMode)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative group px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 ${
          isEditMode
            ? 'bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow-lg shadow-emerald-500/30'
            : isDark
            ? 'bg-gray-700 text-white hover:bg-gray-600'
            : 'bg-white text-gray-900 shadow-lg hover:shadow-xl'
        }`}
      >
        <span className="flex items-center gap-2">
          {isEditMode ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Режим редактирования
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Редактировать
            </>
          )}
        </span>

        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
      </button>

      {isEditMode && isHovered && (
        <div className="absolute top-full mt-2 right-0">
          <div className={`px-3 py-1 rounded-full text-xs whitespace-nowrap ${
            isDark ? 'bg-gray-700 text-white' : 'bg-white text-gray-900 shadow-md'
          }`}>
            Нажмите на элемент для редактирования
          </div>
        </div>
      )}
    </div>
  );
};