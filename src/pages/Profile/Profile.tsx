// src/pages/Profile.tsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { teamMembers } from '@/data/teamData';
import ProfilePage from './ProfilePage';
import { TeamMember } from '@/data/teamData';

const defaultUser: TeamMember = {
  id: "698cc71b-75de-4123-ae34-9281c24ad1bf",
  name: "Стручков Радислав",
  position: "Project Manager",
  description: "Организует рабочие процессы и коммуникацию в команде. Стремлюсь к оптимизации рабочих процессов.",
  image: "/images/team/radislav.jpg",
  profilePath: "radislav",
  socialLinks: {
    phone: "tel:+79997654321",
    telegram: "https://t.me/melunai",
    github: "ferf",
    email: "mailto:radislav@example.com",
  },
  skills: [
    { name: "Project Management", level: 85 },
    { name: "Agile/Scrum", level: 80 },
    { name: "Team Coordination", level: 80 },
  ],
  experience: [
    {
      position: "Project Manager",
      company: "TechTrend",
      period: "2021 - Present",
      description: "Координация проектов и управление командами",
    },
  ],
  education: [
    {
      degree: "Бакалавр управления",
      institution: "Новосибирский государственный университет",
      period: "2017 - 2021",
    },
  ],
  roadmap: [
    { year: 2020, title: 'Junior PM', description: 'Начало карьеры', achievements: ['Первый проект', 'Сертификация'] },
    { year: 2021, title: 'Middle PM', description: 'Рост и развитие', achievements: ['3 проекта', 'Agile coach'] },
    { year: 2022, title: 'Senior PM', description: 'Лидерство', achievements: ['10+ проектов', 'Менторство'] },
    { year: 2023, title: 'Lead PM', description: 'Стратегическое управление', achievements: ['Команда 20+', 'Оптимизация'] },
    { year: 2024, title: 'Head of PM', description: 'Руководство направлением', achievements: ['Департамент', 'Инновации'] },
  ],
};

const Profile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const member = defaultUser;

  return <ProfilePage member={member} />;
};

export default Profile;