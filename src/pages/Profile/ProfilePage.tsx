// src/components/ProfilePage/index.tsx
import React, { useState } from 'react';
import { TeamMember } from '@/data/teamData';
import { HeroSection } from './components/HeroSection';
import { TeamsInfo } from './components/TeamsInfo';
import { LanguageRadar } from './components/LanguageRadar';
import { ProfileTabs } from './components/ProfileTabs';
import { UserRoadmap } from './components/UserRoadmap';
import { PostRoadmap } from './components/UserRoadmap';


interface ProfilePageProps {
  member: TeamMember;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ member }) => {
  const [activeTab, setActiveTab] = useState('skills');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Hero секция с аватаром и летающими пузырьками */}
      <HeroSection member={member} />
      
      {/* Информация о командах и карточки */}
      <TeamsInfo member={member} />
      
      {/* Радиальная диаграмма языков */}
      <LanguageRadar member={member} />
      
      {/* Вкладки с контентом */}
      <ProfileTabs activeTab={activeTab} setActiveTab={setActiveTab} member={member} />
      
      {/* Дорожная карта */}
      <UserRoadmap member={member} />
      <PostRoadmap  />
    </div>
  );
};

export default ProfilePage;