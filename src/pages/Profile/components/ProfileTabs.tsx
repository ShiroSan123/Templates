// src/components/ProfilePage/profile/ProfileTabs.tsx
import React, { useState } from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import { FloatingSkills } from './tabs/FloatingSkills';
import { ProjectCards } from './tabs/ProjectCards';
import { Achievements } from './tabs/Achievements';
import { DetailedInfo } from './tabs/DetailedInfo';

interface ProfileTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  member: TeamMember;
}

const tabs = [
  { id: 'skills', label: 'Навыки', icon: '🎯' },
  { id: 'projects', label: 'Проекты', icon: '🚀' },
  { id: 'achievements', label: 'Достижения', icon: '🏆' },
  { id: 'info', label: 'Подробности', icon: '📊' },
];

export const ProfileTabs: React.FC<ProfileTabsProps> = ({ activeTab, setActiveTab, member }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  const handleTabChange = (tabId: string) => {
    setIsAnimating(true);
    setActiveTab(tabId);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center mb-12">
          <div className={`rounded-2xl p-2 backdrop-blur-xl ${isDark ? 'bg-gray-800/10 border-gray-700' : 'bg-white/10 border-white/20'} border`}>
            <div className="flex space-x-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`relative px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                      : isDark
                      ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                      : 'text-gray-600 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className={`transition-opacity duration-300 ${isAnimating ? 'opacity-0' : 'opacity-100'}`}>
          {activeTab === 'skills' && <FloatingSkills member={member} />}
          {activeTab === 'projects' && <ProjectCards member={member} />}
          {activeTab === 'achievements' && <Achievements member={member} />}
          {activeTab === 'info' && <DetailedInfo member={member} />}
        </div>
      </div>
    </section>
  );
};