// src/components/ProfilePage/index.tsx
import React, { useState } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { EditModeProvider } from './EditModeContext';
import { PostRoadmap } from './components/PostRoadmap';
import { TeamsInfo } from './components/TeamsInfo';
import { LanguageRadar } from './components/LanguageRadar';
import { ProfileTabs } from './components/ProfileTabs';
import { UserRoadmap } from './components/UserRoadmap';
import { EditModeToggle } from './components/EditModeToggle';
import { SaveCancelButtons } from './components/SaveCancelButtons';
import { HeroSection } from './components/HeroSection';

interface ProfilePageProps {
  member: TeamMember;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ member }) => {
  const [activeTab, setActiveTab] = useState('skills');
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <EditModeProvider>
      <div className={`min-h-screen transition-colors duration-500 ease-in-out relative ${
        isDark
          ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900'
          : 'bg-gradient-to-b from-gray-50 via-white to-gray-100'
      }`}>
        <EditModeToggle />
        <SaveCancelButtons />
        
        <HeroSection member={member} />
        <TeamsInfo member={member} />
        <LanguageRadar member={member} />
        <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} member={member} />
        <UserRoadmap member={member} />
        <PostRoadmap />
      </div>
    </EditModeProvider>
  );
};

export default ProfilePage;