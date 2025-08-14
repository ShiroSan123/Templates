// src/contexts/EditModeContext.tsx
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { TeamMember } from '@/data/teamData';

interface EditModeContextProps {
  isEditMode: boolean;
  setIsEditMode: (value: boolean) => void;
  editedMember: TeamMember | null;
  setEditedMember: (member: TeamMember) => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => TeamMember | null;
  resetToDefault: () => void;
}

const EditModeContext = createContext<EditModeContextProps>({
  isEditMode: false,
  setIsEditMode: () => {},
  editedMember: null,
  setEditedMember: () => {},
  saveToLocalStorage: () => {},
  loadFromLocalStorage: () => null,
  resetToDefault: () => {},
});

const LOCAL_STORAGE_KEY = 'profileData';

export const EditModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedMember, setEditedMember] = useState<TeamMember | null>(null);

  const saveToLocalStorage = () => {
    if (editedMember) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(editedMember));
      console.log('Данные сохранены в localStorage');
    }
  };

  const loadFromLocalStorage = (): TeamMember | null => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch (error) {
      console.error('Ошибка загрузки из localStorage:', error);
      return null;
    }
  };

  const resetToDefault = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    setEditedMember(null);
    setIsEditMode(false);
  };

  // Автоматическое сохранение при изменениях
  useEffect(() => {
    if (editedMember && isEditMode) {
      const timer = setTimeout(() => {
        saveToLocalStorage();
      }, 1000); // Дебаунс 1 секунда
      return () => clearTimeout(timer);
    }
  }, [editedMember, isEditMode]);

  return (
    <EditModeContext.Provider value={{
      isEditMode,
      setIsEditMode,
      editedMember,
      setEditedMember,
      saveToLocalStorage,
      loadFromLocalStorage,
      resetToDefault,
    }}>
      {children}
    </EditModeContext.Provider>
  );
};

export const useEditMode = () => useContext(EditModeContext);