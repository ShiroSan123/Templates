// src/components/ProfilePage/profile/tabs/FloatingSkills.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';

interface FloatingSkillsProps {
  member: TeamMember;
}

export const FloatingSkills: React.FC<FloatingSkillsProps> = ({ member }) => {
  return (
    <div className="py-12 overflow-hidden bg-gray-50 dark:bg-gray-900">
      {/* Ряд 1: нечетные влево */}
      <div className="mb-8">
        <div className="flex space-x-8" style={{ animation: 'flowLeft 25s linear infinite' }}>
          {[...member.skills.filter((_, i) => i % 2 !== 0), ...member.skills.filter((_, i) => i % 2 !== 0)].map((skill, index) => (
            <div key={`left-${index}`} className="flex-shrink-0">
              <div className="bg-blue-500 text-white px-8 py-4 rounded-full shadow-md">
                {skill.name} <span className="ml-2 opacity-80">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ряд 2: четные вправо */}
      <div className="mb-8">
        <div className="flex space-x-8" style={{ animation: 'flowRight 30s linear infinite' }}>
          {[...member.skills.filter((_, i) => i % 2 === 0), ...member.skills.filter((_, i) => i % 2 === 0)].map((skill, index) => (
            <div key={`right-${index}`} className="flex-shrink-0">
              <div className="bg-blue-600 text-white px-8 py-4 rounded-full shadow-md">
                {skill.name} <span className="ml-2 opacity-80">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ряд 3: все влево */}
      <div>
        <div className="flex space-x-8" style={{ animation: 'flowLeft 35s linear infinite' }}>
          {[...member.skills, ...member.skills].map((skill, index) => (
            <div key={`all-${index}`} className="flex-shrink-0">
              <div className="bg-blue-700 text-white px-8 py-4 rounded-full shadow-md">
                {skill.name} <span className="ml-2 opacity-80">{skill.level}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes flowLeft {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        
        @keyframes flowRight {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
};