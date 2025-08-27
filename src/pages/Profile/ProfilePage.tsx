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
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  // Добавляем состояние для активной вкладки
  const [activeTab, setActiveTab] = useState<string>('skills');

  return (
    <EditModeProvider>
      <div className={`min-h-screen transition-colors duration-500 ease-in-out relative ${isDark ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-b from-gray-50 via-white to-gray-100'}`}>
        <EditModeToggle />
        <SaveCancelButtons />
        
        <div id="profile-content" className="p-4">
          <HeroSection member={member} />
          <TeamsInfo member={member} />
          <LanguageRadar member={member} />
          {/* Передаём все требуемые пропсы */}
          <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} member={member} />
          <UserRoadmap member={member} />
          <PostRoadmap />
        </div>
      </div>
    </EditModeProvider>
  );
};

export default ProfilePage;