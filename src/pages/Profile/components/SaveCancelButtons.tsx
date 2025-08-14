// src/components/ProfilePage/components/SaveCancelButtons.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEditMode } from '../EditModeContext';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export const SaveCancelButtons: React.FC = () => {
  const { 
    isEditMode, 
    setIsEditMode, 
    saveToLocalStorage, 
    resetToDefault, 
    editedMember,
    loadFromLocalStorage 
  } = useEditMode();
  
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [confirmAction, setConfirmAction] = useState<'save' | 'reset' | 'cancel' | null>(null);

  const handleSave = () => {
    saveToLocalStorage();
    setIsEditMode(false);
    console.log('Изменения сохранены');
  };

  const handleReset = () => {
    setConfirmAction('reset');
    setShowConfirmModal(true);
  };

  const handleCancel = () => {
    setConfirmAction('cancel');
    setShowConfirmModal(true);
  };

  const confirmActionHandler = () => {
    if (confirmAction === 'reset') {
      resetToLocalStorage();
      // Не выходим из режима редактирования
    } else if (confirmAction === 'cancel') {
      resetToLocalStorage();
      setIsEditMode(false);
    }
    setShowConfirmModal(false);
    setConfirmAction(null);
  };

  const resetToLocalStorage = () => {
    localStorage.removeItem('profileData');
    // Перезагружаем страницу для применения начальных значений
    window.location.reload();
  };

  return (
    <>
      <AnimatePresence>
        {isEditMode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-25 right-6 z-50 flex gap-3"
          >
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors flex items-center gap-2"
            >
              <XCircle className="w-4 h-4" />
              Отмена
            </button>
            
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-sky-500 text-white rounded-lg hover:shadow-lg transition-all flex items-center gap-2"
            >
              <CheckCircle className="w-4 h-4" />
              Сохранить
            </button>

            <button
              onClick={handleReset}
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
              title="Сбросить к начальным значениям"
            >
              <RotateCcw className="w-4 h-4" />
              Сброс
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confirm Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={() => setShowConfirmModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative p-6 rounded-2xl shadow-2xl max-w-md w-full mx-4 bg-white dark:bg-gray-800 border dark:border-gray-700"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center">
                <h3 className="text-lg font-semibold mb-2">
                  {confirmAction === 'reset' ? 'Сбросить изменения?' : 'Отменить изменения?'}
                </h3>
                <p className="text-sm mb-6 text-gray-600 dark:text-gray-300">
                  {confirmAction === 'reset' 
                    ? 'Все изменения будут потеряны и данные вернутся к начальным значениям' 
                    : 'Все несохранённые изменения будут потеряны'}
                </p>
                
                <div className="flex gap-3 justify-center">
                  <button
                    onClick={() => setShowConfirmModal(false)}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300"
                  >
                    Продолжить
                  </button>
                  
                  <button
                    onClick={confirmActionHandler}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg text-sm font-medium hover:bg-red-600"
                  >
                    {confirmAction === 'reset' ? 'Сбросить' : 'Отменить'}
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