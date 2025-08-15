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
  activeEditingField: string | null;
  setActiveEditingField: (field: string | null) => void;
}

const EditModeContext = createContext<EditModeContextProps>({
  isEditMode: false,
  setIsEditMode: () => {},
  editedMember: null,
  setEditedMember: () => {},
  saveToLocalStorage: () => {},
  loadFromLocalStorage: () => null,
  resetToDefault: () => {},
  activeEditingField: null,
  setActiveEditingField: () => {},
});

const LOCAL_STORAGE_KEY = 'profileData';

export const EditModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedMember, setEditedMember] = useState<TeamMember | null>(null);
  const [activeEditingField, setActiveEditingField] = useState<string | null>(null);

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
  };

  // Автоматически выключаем все поля при выходе из режима
  useEffect(() => {
    if (!isEditMode) {
      setActiveEditingField(null);
    }
  }, [isEditMode]);

  // Автоматическое сохранение при изменениях
  useEffect(() => {
    if (editedMember && isEditMode) {
      const timer = setTimeout(() => {
        saveToLocalStorage();
      }, 1000);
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
      activeEditingField,
      setActiveEditingField,
    }}>
      {children}
    </EditModeContext.Provider>
  );
};

export const useEditMode = () => useContext(EditModeContext);