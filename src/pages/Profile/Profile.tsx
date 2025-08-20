// src/pages/Profile.tsx
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { teamMembers } from '@/data/teamData';
import ProfilePage from './ProfilePage';
import { TeamMember } from '@/data/teamData';
import { useEditMode } from './EditModeContext';

const defaultUser: TeamMember = {
    id: "1",
    name: "Харлампьев Ренат",
    position: "Fullstack developer",
    description: "Основатель компании с 10-летним опытом в веб-разработке. Специализируюсь на создании высоконагруженных приложений с использованием современных технологий.",
    image: "/images/team/renat.jpg",
    profilePath: "ShiruiSan",
    socialLinks: {
      telegram: "https://t.me/ShiruiSan",
      email: "mailto:renat@example.com",
      github: "https://github.com/renat-dev",
      instagram: "https://instagram.com/renat_dev",
    },
    skills: [
      { name: "JavaScript/TypeScript", level: 95 },
      { name: "React/Next.js", level: 90 },
      { name: "Node.js/NestJS", level: 85 },
      { name: "Database Design", level: 80 },
      { name: "DevOps", level: 75 },
    ],
    experience: [
      {
        id: 1,
        position: "Lead Developer",
        company: "TechSolutions Inc.",
        period: "2020 - Present",
        description: "Руководство командой разработчиков, архитектура сложных систем",
      },
      {
        id: 2,
        position: "Senior Fullstack Developer",
        company: "WebInnovations",
        period: "2016 - 2020",
        description: "Разработка и оптимизация веб-приложений",
      },
      {
        id: 3,
        position: "Frontend Developer",
        company: "DigitalAgency",
        period: "2013 - 2016",
        description: "Создание пользовательских интерфейсов",
      },
    ],
    education: [
      {
        id: 1,
        degree: "Магистр компьютерных наук",
        institution: "Якутский государственный университет",
        period: "2011 - 2016",
      },
    ],
    roadmap: [
      { year: 2020, title: 'Junior Dev', description: 'React & Node.js', achievements: ['First app', 'REST API'] },
      { year: 2021, title: 'Middle Dev', description: 'Full-stack', achievements: ['Microservices', 'Team lead'] },
      { year: 2022, title: 'Senior Dev', description: 'Architecture', achievements: ['System design', 'Mentor'] },
      { year: 2023, title: 'Lead Dev', description: 'Strategic', achievements: ['10+ projects', '15 devs'] },
      { year: 2024, title: 'Tech Lead', description: 'Company-wide', achievements: ['Board', 'Innovation'] },
      { year: 2024, title: 'Tech Lead', description: 'Company-wide', achievements: ['Board', 'Innovation'] },
      { year: 2024, title: 'Tech Lead', description: 'Company-wide', achievements: ['Board', 'Innovation'] },
      { year: 2024, title: 'Tech Lead', description: 'Company-wide', achievements: ['Board', 'Innovation'] },
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/renat-khabibulin", label: "LinkedIn" },
      { id: "2", type: "website", value: "https://renat-dev.tech", label: "Portfolio" },
    ]
};

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { loadFromLocalStorage, setEditedMember } = useEditMode();
  
  // Загружаем сохраненные данные при монтировании
  useEffect(() => {
    const savedData = loadFromLocalStorage();
    if (savedData) {
      setEditedMember(savedData);
      console.log('Загружены сохраненные данные:', savedData);
    }
  }, [loadFromLocalStorage, setEditedMember]);

  const member = defaultUser;

  return <ProfilePage member={member} />;
};

export default Profile;