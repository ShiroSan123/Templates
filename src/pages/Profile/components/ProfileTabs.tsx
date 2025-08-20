// src/components/ProfilePage/profile/ProfileTabs.tsx
import React from 'react';
import { motion } from 'framer-motion';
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


  // === содержание вкладок без мигания ===
  const renderContent = () => {
    switch (activeTab) {
      case 'skills':
        return <FloatingSkills member={member} />;
      case 'projects':
        return <ProjectCards member={member} />;
      case 'achievements':
        return <Achievements member={member} />;
      case 'info':
        return <DetailedInfo member={member} />;
      default:
        return null;
    }
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* кнопки-табы */}
        <div className="flex justify-center mb-12">
          <div
            className={`
              rounded-2xl p-2 backdrop-blur-xl flex space-x-2
              ${isDark
                ? 'bg-gray-800/10 border border-gray-700/50'
                : 'bg-white/60 border border-gray-300/50 shadow-sm'
              }
            `}
          >
            {tabs.map((tab, i) => (
              <motion.button
                key={tab.id}
                custom={i}
                initial="hidden"
                animate="visible"
                  transition={{
                  delay: i * 0.08,
                  type: 'spring',
                  stiffness: 220,
                  damping: 25,
                }}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative px-5 py-2.5 rounded-lg text-sm font-medium
                  transition-colors duration-200
                  ${activeTab === tab.id
                    ? 'text-white'
                    : isDark
                    ? 'text-gray-300 hover:text-white'
                    : 'text-gray-700 hover:text-gray-900'
                  }
                `}
              >
                {/* подсветка-индикатор */}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500"
                    transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center">
                  <span className="mr-1.5">{tab.icon}</span>
                  {tab.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* контент без мигания */}
        <motion.div
          key={activeTab} // оставляем только для перехода анимации
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        >
          {renderContent()}
        </motion.div>
      </div>
    </section>
  );
};