// src/components/ProfilePage/profile/ProfileTabs.tsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

export const ProfileTabs: React.FC<ProfileTabsProps> = ({
  activeTab,
  setActiveTab,
  member,
}) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* кнопки-вкладки */}
        <div className="flex justify-center mb-12">
          <div
            className={`rounded-2xl p-2 backdrop-blur-xl ${
              isDark ? 'bg-gray-800/10 border-gray-700' : 'bg-white/10 border-white/20'
            } border flex space-x-2`}
          >
            {tabs.map((tab, idx) => (
              <motion.button
                key={tab.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1, type: 'spring', stiffness: 200 }}
                onClick={() => handleTabChange(tab.id)}
                className={`
                  relative px-6 py-3 rounded-xl text-sm font-medium
                  transition-colors duration-200 ease-out
                  ${activeTab === tab.id
                    ? 'text-white'
                    : isDark
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-700 hover:text-gray-900'
                  }
                `}
              >
                {/* плавающий индикатор */}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center">
                  <span className="mr-2">{tab.icon}</span>
                  {tab.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* контент с fade-in */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {activeTab === 'skills' && <FloatingSkills member={member} />}
            {activeTab === 'projects' && <ProjectCards member={member} />}
            {activeTab === 'achievements' && <Achievements member={member} />}
            {activeTab === 'info' && <DetailedInfo member={member} />}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};