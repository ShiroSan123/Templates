// components/profile/tabs/DetailedInfo.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';

interface DetailedInfoProps {
  member: TeamMember;
}

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <section className="group">
      <h3 className={`text-3xl font-bold mb-6 transition-all duration-300 ${
        isDark 
          ? 'text-white group-hover:text-blue-400' 
          : 'text-gray-900 group-hover:text-blue-600'
      }`}>
        {title}
      </h3>
      {children}
    </section>
  );
};

const ExperienceCard: React.FC<{ exp: TeamMember['experience'][0]; index: number }> = ({ exp, index }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <div 
      className={`relative overflow-hidden rounded-2xl p-6 shadow-lg transition-all duration-300 border ${
        isDark 
          ? 'bg-gray-800/50 border-gray-700 hover:border-blue-800' 
          : 'bg-white border-gray-100 hover:border-blue-200'
      } hover:shadow-2xl`}
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{exp.position}</h4>
          <p className={`text-sm font-medium mb-1 ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{exp.company}</p>
          <p className={`text-xs mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{exp.period}</p>
          <p className={`leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{exp.description}</p>
        </div>
        
        <div className="ml-4 flex-shrink-0">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
            {index + 1}
          </div>
        </div>
      </div>
    </div>
  );
};

const EducationCard: React.FC<{ edu: TeamMember['education'][0] }> = ({ edu }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <div className={`rounded-2xl p-6 shadow-lg transition-all duration-300 ${
      isDark 
        ? 'bg-gradient-to-br from-gray-800/50 to-gray-900/50 hover:shadow-xl' 
        : 'bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-xl'
    }`}>
      <div className="flex items-center">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-blue-500 rounded-2xl flex items-center justify-center mr-4">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
          </svg>
        </div>
        <div>
          <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{edu.degree}</h4>
          <p className={`font-medium mt-1 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>{edu.institution}</p>
          <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{edu.period}</p>
        </div>
      </div>
    </div>
  );
};

const SocialLink: React.FC<{ href?: string; icon: string; label: string; color: string }> = ({ 
  href, icon, label, color 
}) => {
  if (!href) return null;
  
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <a 
      href={href}
      className={`group relative inline-flex items-center px-6 py-3 rounded-full shadow-lg transition-all duration-300 transform hover:-translate-y-1 ${
        isDark 
          ? 'bg-gray-800 hover:shadow-xl' 
          : 'bg-white hover:shadow-xl'
      }`}
    >
      <span className={`absolute inset-0 rounded-full bg-gradient-to-r ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
      
      <svg className={`w-5 h-5 mr-3 text-${color.split('-')[1]}-500`} fill="currentColor" viewBox="0 0 20 20">
        <path d={icon} />
      </svg>
      
      <span className={`font-medium transition-colors ${
        isDark ? 'text-gray-300 group-hover:text-white' : 'text-gray-700 group-hover:text-gray-900'
      }`}>
        {label}
      </span>
      
      <svg className={`ml-2 w-4 h-4 transition-colors ${
        isDark ? 'text-gray-500 group-hover:text-gray-300' : 'text-gray-400 group-hover:text-gray-600'
      }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M17 7H7M17 7V17" />
      </svg>
    </a>
  );
};

export const DetailedInfo: React.FC<DetailedInfoProps> = ({ member }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  const socialIcons = {
    telegram: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    github: "M10 0a10 10 0 00-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69a3.6 3.6 0 01.1-2.64s.84-.27 2.75 1.02a9.58 9.58 0 015 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.37.2 2.4.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.33 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .26.18.58.69.48A10 10 0 0010 0z",
    email: "M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884zM18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <div className="space-y-16">
        <Section title="Опыт работы">
          <div className="space-y-6">
            {member.experience.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} index={index} />
            ))}
          </div>
        </Section>

        <Section title="Образование">
          <div className="grid gap-6">
            {member.education.map((edu, index) => (
              <EducationCard key={index} edu={edu} />
            ))}
          </div>
        </Section>

        <Section title="Контакты и ссылки">
          <div className="flex flex-wrap gap-4">
            <SocialLink 
              href={member.socialLinks.telegram} 
              icon={socialIcons.telegram}
              label="Telegram"
              color="from-blue-400 to-blue-600"
            />
            <SocialLink 
              href={member.socialLinks.github} 
              icon={socialIcons.github}
              label="GitHub"
              color="from-gray-700 to-gray-900"
            />
            <SocialLink 
              href={member.socialLinks.email} 
              icon={socialIcons.email}
              label="Email"
              color="from-red-400 to-pink-600"
            />
          </div>
        </Section>
      </div>

      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className={`absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl ${
          isDark 
            ? 'bg-blue-400/5' 
            : 'bg-blue-400/10'
        }`} />
        <div className={`absolute top-3/4 right-1/4 w-96 h-96 rounded-full blur-3xl ${
          isDark 
            ? 'bg-purple-400/5' 
            : 'bg-purple-400/10'
        }`} />
      </div>
    </div>
  );
};