// src/components/ProfilePage/profile/TeamsInfo.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';

interface TeamsInfoProps {
  member: TeamMember;
}

export const TeamsInfo: React.FC<TeamsInfoProps> = ({ member }) => {
  const teams = [
    { name: 'Core Development Team', role: 'Lead Project Manager', status: 'Active', color: 'from-blue-500 to-cyan-500' },
    { name: 'Design System Team', role: 'Agile Coach', status: 'Active', color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            Команды и роли
          </span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {teams.map((team, index) => (
            <div 
              key={index}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${team.color} rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500`}></div>
              <div className="relative bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{team.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    team.status === 'Active' 
                      ? 'bg-green-500/20 text-green-500' 
                      : 'bg-gray-500/20 text-gray-500'
                  }`}>
                    {team.status}
                  </span>
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300">{team.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Официальная информация */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
            <div className="relative bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
                <span className="mr-3">📋</span>
                Официальная информация
              </h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-400 w-32">Должность:</span>
                  <span className="text-gray-900 dark:text-white font-medium">{member.position}</span>
                </div>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-400 w-32">Email:</span>
                  <a href={member.socialLinks.email} className="text-blue-500 hover:text-blue-600 transition-colors">
                    {member.socialLinks.email?.replace('mailto:', '')}
                  </a>
                </div>
                {member.socialLinks.phone && (
                  <div className="flex items-center">
                    <span className="text-gray-600 dark:text-gray-400 w-32">Телефон:</span>
                    <a href={member.socialLinks.phone} className="text-blue-500 hover:text-blue-600 transition-colors">
                      {member.socialLinks.phone?.replace('tel:', '')}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* О себе */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
            <div className="relative bg-white/10 dark:bg-gray-800/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center">
                <span className="mr-3">👤</span>
                Обо мне
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {member.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};