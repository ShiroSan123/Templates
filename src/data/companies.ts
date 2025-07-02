// src/data/companies.ts

export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  status: 'active' | 'completed' | 'planned';
}

export interface Employer {
  id: number;
  name: string;
  logo: string;
  email: string;
  phone: string;
  description: string;
  projects: Project[];
}

export const employers: Employer[] = [
  {
    id: 1,
    name: 'TechSolutions Inc.',
    logo: '/images/employers/techsolutions.png',
    email: 'hr@techsolutions.com',
    phone: '+7 (123) 456-7890',
    description: 'Крупная IT-компания...',
    projects: [
      {
        id: 101,
        name: 'Облачная CRM система',
        description: 'Разработка CRM системы...',
        technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
        status: 'active'
      },
      {
        id: 102,
        name: 'Аналитическая платформа',
        description: 'Система для анализа данных...',
        technologies: ['Python', 'Apache Spark', 'Kafka', 'React'],
        status: 'completed'
      }
    ]
  },
  {
    id: 1,
    name: 'Pornhub',
    logo: '/images/employers/techsolutions.png',
    email: 'hr@techsolutions.com',
    phone: '+7 (123) 456-7890',
    description: 'Крупная IT-компания...',
    projects: [
      {
        id: 101,
        name: 'Облачная CRM система',
        description: 'Разработка CRM системы...',
        technologies: ['React', 'Node.js', 'MongoDB', 'AWS'],
        status: 'active'
      },
    ]
  },
];
