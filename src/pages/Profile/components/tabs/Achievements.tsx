// components/profile/tabs/Achievements.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';

interface AchievementsProps {
  member: TeamMember;
}

const achievements = [
  { id: 1, title: 'First Commit', description: 'Made first contribution', icon: '🎯', date: '2023-01-15' },
  { id: 2, title: 'Code Master', description: '1000+ lines of code', icon: '💻', date: '2023-03-20' },
  { id: 3, title: 'Team Player', description: 'Collaborated on 5+ projects', icon: '🤝', date: '2023-06-10' },
  { id: 4, title: 'Bug Hunter', description: 'Fixed 50+ bugs', icon: '🐛', date: '2023-08-05' },
];

export const Achievements: React.FC<AchievementsProps> = ({ member }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {achievements.map((achievement) => (
        <div key={achievement.id} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
          <div className="flex items-center mb-4">
            <div className="text-4xl mr-4">{achievement.icon}</div>
            <div>
              <h3 className="text-lg font-semibold">{achievement.title}</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">{achievement.date}</p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-300">{achievement.description}</p>
        </div>
      ))}
    </div>
  );
};