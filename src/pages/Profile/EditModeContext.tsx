// src/contexts/EditModeContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { TeamMember } from '@/data/teamData';

interface EditModeContextProps {
  isEditMode: boolean;
  setIsEditMode: (value: boolean) => void;
  editedMember: TeamMember | null;
  setEditedMember: (member: TeamMember) => void;
}

const EditModeContext = createContext<EditModeContextProps>({
  isEditMode: false,
  setIsEditMode: () => {},
  editedMember: null,
  setEditedMember: () => {},
});

export const EditModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isEditMode, setIsEditMode] = useState(false);
  const [editedMember, setEditedMember] = useState<TeamMember | null>(null);

  return (
    <EditModeContext.Provider value={{ isEditMode, setIsEditMode, editedMember, setEditedMember }}>
      {children}
    </EditModeContext.Provider>
  );
};

export const useEditMode = () => useContext(EditModeContext);