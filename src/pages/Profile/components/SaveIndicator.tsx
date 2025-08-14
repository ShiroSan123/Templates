// src/components/ProfilePage/components/SaveIndicator.tsx
import React, { useState, useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import { useEditMode } from '../EditModeContext';

export const SaveIndicator: React.FC = () => {
  const [show, setShow] = useState(false);
  const { editedMember, isEditMode } = useEditMode();

  useEffect(() => {
    if (isEditMode && editedMember) {
      setShow(true);
      const timer = setTimeout(() => setShow(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [editedMember, isEditMode]);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 left-6 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2">
      <CheckCircle className="w-4 h-4" />
      <span className="text-sm">Автосохранение...</span>
    </div>
  );
};