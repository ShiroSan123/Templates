// components/profile/tabs/DetailedInfo.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';

interface DetailedInfoProps {
  member: TeamMember;
}

export const DetailedInfo: React.FC<DetailedInfoProps> = ({ member }) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-bold mb-4">Опыт работы</h3>
        <div className="space-y-4">
          {member.experience.map((exp, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
              <h4 className="text-lg font-semibold">{exp.position}</h4>
              <p className="text-gray-600 dark:text-gray-300">{exp.company} • {exp.period}</p>
              <p className="mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4">Образование</h3>
        <div className="space-y-4">
          {member.education.map((edu, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow">
              <h4 className="text-lg font-semibold">{edu.degree}</h4>
              <p className="text-gray-600 dark:text-gray-300">{edu.institution} • {edu.period}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold mb-4">Контакты и ссылки</h3>
        <div className="flex flex-wrap gap-4">
          {member.socialLinks.telegram && (
            <a href={member.socialLinks.telegram} className="text-blue-500 hover:underline">
              Telegram
            </a>
          )}
          {member.socialLinks.github && (
            <a href={member.socialLinks.github} className="text-blue-500 hover:underline">
              GitHub
            </a>
          )}
          {member.socialLinks.email && (
            <a href={member.socialLinks.email} className="text-blue-500 hover:underline">
              Email
            </a>
          )}
        </div>
      </div>
    </div>
  );
};