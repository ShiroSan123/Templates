// src/components/ProfilePage/index.tsx
import React, { useState } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { PostRoadmap } from './components/PostRoadmap';
import { HeroSection } from './components/HeroSection';
import { TeamsInfo } from './components/TeamsInfo';
import { LanguageRadar } from './components/LanguageRadar';
import { ProfileTabs } from './components/ProfileTabs';
import { UserRoadmap } from './components/UserRoadmap';

interface ProfilePageProps {
  member: TeamMember;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ member }) => {
  const [activeTab, setActiveTab] = useState('skills');
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <div className={`min-h-screen transition-colors duration-500 ease-in-out ${
      isDark
        ? 'bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-b from-gray-50 via-white to-gray-100'
    }`}>
      <HeroSection member={member} />
      <TeamsInfo member={member} />
      <LanguageRadar member={member} />
      <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} member={member} />
      <UserRoadmap member={member} />
      <PostRoadmap />
    </div>
  );
};

export default ProfilePage;