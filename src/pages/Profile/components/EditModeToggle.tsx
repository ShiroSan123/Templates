// src/components/ProfilePage/components/EditModeToggle.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEditMode } from '../EditModeContext';
import { useAppContext } from '@/app/AppContext';

export const EditModeToggle: React.FC = () => {
  const { isEditMode, setIsEditMode, editedMember, resetToDefault } = useEditMode();
  const { settings } = useAppContext();
  const isDark = settings.darkMode;
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleToggle = () => {
    if (isEditMode && editedMember) {
      // Проверяем, есть ли реальные изменения
      const originalMember = JSON.parse(localStorage.getItem('profileData') || '{}');
      const hasChanges = JSON.stringify(editedMember) !== JSON.stringify(originalMember);
      
      if (hasChanges) {
        setShowModal(true);
      } else {
        setIsEditMode(false);
      }
    } else {
      setIsEditMode(!isEditMode);
    }
  };

  const confirmExit = () => {
    resetToDefault();
    setIsEditMode(false);
    setShowModal(false);
  };

  const cancelExit = () => {
    setShowModal(false);
  };

  return (
    <>
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={handleToggle}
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
                Выйти из редактирования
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

      {/* Модальное окно для подтверждения выхода */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={cancelExit}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative w-full max-w-md rounded-2xl p-6 ${
                isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 mb-4">
                  <svg className="h-6 w-6 text-yellow-600 dark:text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                </div>
                
                <h3 className={`text-lg font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  У вас есть несохранённые изменения
                </h3>
                
                <p className={`text-sm mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                  Все изменения будут потеряны. Вы уверены, что хотите выйти из режима редактирования?
                </p>
                
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={cancelExit}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isDark 
                        ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' 
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Продолжить редактирование
                  </button>
                  
                  <button
                    onClick={confirmExit}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600 transition-colors"
                  >
                    Выйти и сбросить
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};