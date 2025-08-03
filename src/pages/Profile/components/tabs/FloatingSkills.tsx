// src/components/ProfilePage/profile/tabs/FloatingSkills.tsx
import React from 'react';
import { TeamMember } from '@/data/teamData';
import { useAppContext } from '@/app/AppContext';
import styles from './FloatingSkills.module.css';

interface FloatingSkillsProps {
  member: TeamMember;
}

export const FloatingSkills: React.FC<FloatingSkillsProps> = ({ member }) => {
  const { settings } = useAppContext();
  const isDark = settings.darkMode;

  return (
    <div className={`${styles.floatingSkills} ${isDark ? styles.dark : ''}`}>
      {member.skills.map((skill, index) => (
        <div
          key={index}
          className={styles.skillBubble}
          style={{
            left: `${10 + (index * 18) % 70}%`,
            top: `${20 + (index * 25) % 60}%`,
            animationDelay: `${index * 0.5}s`,
          }}
        >
          {skill.name} <span className={styles.level}>{skill.level}%</span>
        </div>
      ))}
    </div>
  );
};