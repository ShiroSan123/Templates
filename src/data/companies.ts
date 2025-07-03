// src/data/companies.ts

export interface Project {
  id: number;
  name: string;
  description: string;
  technologies: string[];
  status: 'active' | 'completed' | 'planned';
  startDate: string;
}

export interface Employer {
  id: number;
  slug: string; // NEW
  name: string;
  logo: string;
  email: string;
  phone: string;
  description: string;
  website: string;
  industry: string;
  employees: string;
  founded: string;
  projects: Project[];
}

export const employers: Employer[] = [
  {
    id: 1,
    slug: 'techsolutionsinc',
    name: 'TechSolutions Inc.',
    logo: '/images/employers/techsolutions.png',
    email: 'hr@techsolutions.com',
    phone: '+7 (123) 456-7890',
    description: 'Крупная IT-компания...',
    website: 'https://techsolutions.com',
    industry: 'Информационные технологии',
    employees: '500+ сотрудников',
    founded: '2010 год',
    projects: [
      {
        id: 101,
        name: 'Облачная CRM система',
        description: 'Разработка CRM...',
        technologies: ['React', 'Node.js'],
        status: 'active',
        startDate: '2022-03-15'
      }
    ]
  },
  {
    id: 2,
    slug: 'webinnovations',
    name: 'WebInnovations',
    logo: '/images/employers/webinnovations.png',
    email: 'contact@webinnovations.ru',
    phone: '+7 (987) 654-3210',
    description: 'Студия веб-разработки...',
    website: 'https://webinnovations.ru',
    industry: 'Веб-разработка',
    employees: '50+ сотрудников',
    founded: '2015 год',
    projects: []
  }
];
