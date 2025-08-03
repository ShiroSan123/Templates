// src/components/ProfilePage/components/SaveCancelButtons.tsx
import React from 'react';
import { useEditMode } from '../EditModeContext';
import { AnimatePresence, motion } from 'framer-motion';

export const SaveCancelButtons: React.FC = () => {
  const { isEditMode, setIsEditMode } = useEditMode();

  return (
    <AnimatePresence>
      {isEditMode && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-25 right-6 z-50 flex gap-3"
        >
          <button
            onClick={() => setIsEditMode(false)}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            Отмена
          </button>
          <button
            onClick={() => {
              // Здесь будет логика сохранения
              setIsEditMode(false);
            }}
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Сохранить
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};