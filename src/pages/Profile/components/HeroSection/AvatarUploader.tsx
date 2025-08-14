// src/components/ProfilePage/components/HeroSection/AvatarUploader.tsx
import React from 'react';
import { useAppContext } from '@/app/AppContext';

interface AvatarUploaderProps {
  image: string;
  name: string;
  onImageChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isEditMode: boolean;
}

export const AvatarUploader: React.FC<AvatarUploaderProps> = ({ 
  image, 
  name, 
  onImageChange, 
  isEditMode 
}) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <div className="relative group">
      <div className={`w-48 h-48 rounded-full overflow-hidden border-4 ${isDark ? 'border-blue-400' : 'border-blue-500'} shadow-xl`}>
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {isEditMode && (
        <>
          <button
            onClick={() => document.getElementById('avatar-input')?.click()}
            className="absolute inset-0 backdrop-blur-sm bg-opacity-50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            📷
          </button>
          <input
            id="avatar-input"
            type="file"
            accept="image/*"
            onChange={onImageChange}
            className="hidden"
          />
        </>
      )}
    </div>
  );
};