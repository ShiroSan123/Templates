// src/components/ProfilePage/components/HeroSection/index.tsx
import React, { useState, useCallback, useEffect } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { useEditMode } from '../../EditModeContext';
import { AvatarUploader } from './AvatarUploader';
import { EditableField, type EditableFields } from './EditableField';
import { SkillsCanvas } from './SkillsCanvas';
import { teamMembers } from '@/data/teamData';

interface HeroSectionProps {
  member: TeamMember;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ member }) => {
  const { settings } = useAppContext();
  const { isEditMode, editedMember, setEditedMember } = useEditMode();
  const isDark = settings.darkMode;

  // Используем teamData для стабильности
  const baseMember = teamMembers.find(m => m.id === member.id) || member;
  const displayMember = editedMember || baseMember;

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const updatedMember = {
          ...(editedMember || baseMember),
          image: reader.result as string,
          skills: baseMember.skills
        };
        setEditedMember(updatedMember);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section className="relative py-32 px-4 overflow-hidden border-0">
      <SkillsCanvas 
        key={`skills-canvas-${displayMember.id}-${displayMember.skills.length}`} 
        skills={displayMember.skills} 
      />
      
      <div className="relative z-10 flex flex-col items-center justify-center">
        <AvatarUploader
          image={displayMember.image}
          name={displayMember.name}
          onImageChange={handleAvatarChange}
          isEditMode={isEditMode}
        />

        <div className="mt-8 text-center space-y-2">
          <div>
            <EditableField
              field="name"
              value={displayMember.name}
              className={`text-4xl font-bold ${isDark ? 'text-gray-100' : 'text-gray-800'}`}
            />
          </div>
          <div>
            <EditableField
              field="profilePath"
              value={`@${displayMember.profilePath}`}
              className={`text-xl ${isDark ? 'text-gray-400' : 'text-gray-600'}`}
            />
          </div>
          <div>
            <EditableField
              field="position"
              value={displayMember.position}
              className={`text-lg ${isDark ? 'text-gray-500' : 'text-gray-500'}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
};