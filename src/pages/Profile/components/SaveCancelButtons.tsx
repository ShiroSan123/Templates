// src/components/ProfilePage/components/SaveCancelButtons.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useEditMode } from '../EditModeContext';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { useAppContext } from '@/app/AppContext';

type ModalAction = 'save' | 'cancel' | 'reset' | 'edit';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  actionType: ModalAction;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({ isOpen, onClose, onConfirm, actionType }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  const getModalContent = () => {
    switch (actionType) {
      case 'reset':
        return {
          title: 'Сбросить все изменения?',
          message: 'Все изменения будут потеряны и данные вернутся к начальным значениям',
          confirmText: 'Сбросить',
          confirmColor: 'bg-red-500 hover:bg-red-600'
        };
      case 'cancel':
        return {
          title: 'Отменить изменения?',
          message: 'Все несохранённые изменения будут потеряны',
          confirmText: 'Отменить',
          confirmColor: 'bg-orange-500 hover:bg-orange-600'
        };
      case 'edit':
        return {
          title: 'Редактировать профиль?',
          message: 'Текущие несохранённые изменения будут потеряны',
          confirmText: 'Продолжить',
          confirmColor: 'bg-blue-500 hover:bg-blue-600'
        };
      default:
        return {
          title: 'Сохранить изменения?',
          message: 'Сохранить все внесённые изменения?',
          confirmText: 'Сохранить',
          confirmColor: 'bg-green-500 hover:bg-green-600'
        };
    }
  };

  const content = getModalContent();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
          onClick={onClose}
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
                {content.title}
              </h3>
              
              <p className={`text-sm mb-6 ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                {content.message}
              </p>
              
              <div className="flex gap-3 justify-center">
                <button
                  onClick={onClose}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDark 
                      ? 'bg-gray-700 text-gray-200 hover:bg-gray-600' 
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Продолжить редактирование
                </button>
                
                <button
                  onClick={onConfirm}
                  className={`px-4 py-2 text-white rounded-lg text-sm font-medium transition-colors ${content.confirmColor}`}
                >
                  {content.confirmText}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const SaveCancelButtons: React.FC = () => {
  const { 
    isEditMode, 
    setIsEditMode, 
    saveToLocalStorage, 
    resetToDefault, 
    editedMember,
    loadFromLocalStorage 
  } = useEditMode();
  
  const [showModal, setShowModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<ModalAction | null>(null);

  const handleSave = () => {
    saveToLocalStorage();
    setIsEditMode(false);
    console.log('Изменения сохранены');
  };

  const handleReset = () => {
    setPendingAction('reset');
    setShowModal(true);
  };

  const handleCancel = () => {
    setPendingAction('cancel');
    setShowModal(true);
  };

  const handleEditModeToggle = () => {
    if (isEditMode && editedMember) {
      // Если есть несохранённые изменения
      setPendingAction('edit');
      setShowModal(true);
    } else {
      setIsEditMode(!isEditMode);
    }
  };

  const confirmAction = () => {
    if (pendingAction === 'save') {
      handleSave();
    } else if (pendingAction === 'reset') {
      resetToDefault();
      setIsEditMode(true);
      // Не выходим из режима редактирования для сброса
    } else if (pendingAction === 'cancel') {
      resetToDefault();
      setIsEditMode(false);
    } else if (pendingAction === 'edit') {
      resetToDefault();
      setIsEditMode(true); // Переключаем режим после сброса
    }
    
    setShowModal(false);
    setPendingAction(null);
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

      <ConfirmModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmAction}
        actionType={pendingAction || 'save'}
      />
    </>
  );
};