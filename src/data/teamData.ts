export interface SocialLinks {
	telegram?: string;
	email?: string;
	github?: string;
	instagram?: string;
	phone?: string;
}

export interface Skill {
	name: string;
	level: number;
}

export type ExperienceWithId = Experience;
export type EducationWithId = Education;
export type ContactWithId = Contact;

// Helper функции для работы с данными
export const createExperience = (data: Omit<Experience, 'id'>): Experience => ({
  ...data,
  id: Date.now()
});

export const createEducation = (data: Omit<Education, 'id'>): Education => ({
  ...data,
  id: Date.now()
});

export const createContact = (data: Omit<Contact, 'id'>): Contact => ({
  ...data,
  id: Date.now().toString()
});

export interface Experience {
  id: number; // добавить
  position: string;
  company: string;
  period: string;
  description: string;
}

export interface Education {
  id: number; // добавить
  degree: string;
  institution: string;
  period: string;
}
export interface Contact {
  id: string;
  type: 'email' | 'phone' | 'telegram' | 'linkedin' | 'github' | 'website';
  value: string;
  label: string;
}

export interface RoadmapItem {
  year: number;
  title: string;
  description: string;
  achievements: string[];
}

// src/data/teamData.ts
export interface TeamMember {
  id: string;
  name: string;
  position: string;
  description: string;
  image: string;
  profilePath: string;
  socialLinks: {
    telegram?: string;
    email?: string;
    github?: string;
    instagram?: string;
    phone?: string;
  };
  skills: { name: string; level: number }[];
  experience: Array<{ id: number; position: string; company: string; period: string; description: string }>;
  education: Array<{ id: number; degree: string; institution: string; period: string }>;
  roadmap: Array<{ year: number; title: string; description: string; achievements: string[] }>;
  contact: Array<{ id: string; type: string; value: string; label: string }>;
  projects?: Array<{
    id: number;
    title: string;
    description: string;
    image: string;
    tags: string[];
    stats: { users: string; uptime: string; commits: number };
    links: { demo?: string; github?: string };
    status: string;
  }>;
}

export const teamMembers: TeamMember[] = [
  {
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
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/renat-khabibulin", label: "LinkedIn" },
      { id: "2", type: "website", value: "https://renat-dev.tech", label: "Portfolio" },
    ]
  },
  {
    id: "2",
    name: "Перьмяков Никита",
    position: "UI/UX Designer",
    description: "Специалист по созданию интуитивно понятных интерфейсов. Фокусируюсь на создании удобных и эстетичных пользовательских интерфейсов.",
    image: "/images/team/nikita.jpg",
    profilePath: "nikita",
    socialLinks: {
      instagram: "https://instagram.com/nikita_designer",
      email: "mailto:nikita@example.com",
      telegram: "https://t.me/nikita_designer",
    },
    skills: [
      { name: "UI/UX Design", level: 90 },
      { name: "Figma", level: 95 },
      { name: "Prototyping", level: 85 },
      { name: "User Research", level: 80 },
    ],
    experience: [
      {
        id: 1,
        position: "Senior UI/UX Designer",
        company: "DesignStudio",
        period: "2018 - Present",
        description: "Проектирование пользовательских интерфейсов для веб и мобильных приложений",
      },
      {
        id: 2,
        position: "UI Designer",
        company: "CreativeAgency",
        period: "2016 - 2018",
        description: "Разработка дизайн-систем и визуального стиля",
      },
    ],
    education: [
      {
        id: 1,
        degree: "Бакалавр дизайна",
        institution: "Московский институт дизайна",
        period: "2014 - 2018",
      },
    ],
    roadmap: [
      { year: 2018, title: 'Junior Designer', description: 'UI Design Basics', achievements: ['First portfolio', 'Figma mastery'] },
      { year: 2019, title: 'UI Designer', description: 'Full-stack Design', achievements: ['Design system', 'Mobile apps'] },
      { year: 2020, title: 'UX Designer', description: 'User Experience', achievements: ['User research', 'Product design'] },
      { year: 2021, title: 'Senior Designer', description: 'Team Leadership', achievements: ['5+ projects', 'Mentoring'] },
      { year: 2022, title: 'Design Lead', description: 'Strategic Design', achievements: ['Design strategy', 'Team management'] },
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/nikita-permyakov", label: "LinkedIn" },
      { id: "2", type: "website", value: "https://nikita-designs.com", label: "Portfolio" },
      { id: "3", type: "github", value: "https://github.com/nikita-ui", label: "UI Kits" },
    ]
  },
  {
    id: "3",
    name: "Иванов Михаил",
    position: "Backend Developer",
    description: "Эксперт по серверной части и архитектуре приложений. Специализируюсь на оптимизации серверных систем.",
    image: "/images/team/mikhail.jpg",
    profilePath: "mikhail",
    socialLinks: {
      github: "https://github.com/mikhail-code",
      email: "mailto:mikhail@example.com",
      telegram: "https://t.me/mikhail_dev",
    },
    skills: [
      { name: "Python", level: 90 },
      { name: "Django", level: 85 },
      { name: "PostgreSQL", level: 80 },
      { name: "API Development", level: 85 },
    ],
    experience: [
      {
        id: 1,
        position: "Backend Developer",
        company: "TechCorp",
        period: "2019 - Present",
        description: "Разработка серверной части высоконагруженных систем",
      },
      {
        id: 2,
        position: "Python Developer",
        company: "DataSolutions",
        period: "2017 - 2019",
        description: "Разработка REST API и работа с базами данных",
      },
    ],
    education: [
      {
        id: 1,
        degree: "Бакалавр информационных технологий",
        institution: "Санкт-Петербургский университет",
        period: "2015 - 2019",
      },
    ],
    roadmap: [
      { year: 2019, title: 'Junior Python Dev', description: 'Django Basics', achievements: ['First API', 'Database design'] },
      { year: 2020, title: 'Middle Developer', description: 'Microservices', achievements: ['REST APIs', 'Docker'] },
      { year: 2021, title: 'Senior Developer', description: 'System Architecture', achievements: ['High-load systems', 'Optimization'] },
      { year: 2022, title: 'Backend Lead', description: 'Team Management', achievements: ['Team lead', 'Architecture'] },
      { year: 2023, title: 'Principal Engineer', description: 'Technical Strategy', achievements: ['System design', 'Mentoring'] },
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/mikhail-ivanov-dev", label: "LinkedIn" },
      { id: "2", type: "website", value: "https://mikhail-backend.dev", label: "Blog" },
    ]
  },
  {
    id: "4",
    name: "Габышев Давид",
    position: "Project Manager",
    description: "Организует рабочие процессы и коммуникацию в команде. Обеспечиваю выполнение проектов в срок.",
    image: "/images/team/david.jpg",
    profilePath: "david",
    socialLinks: {
      phone: "tel:+79997654321",
      telegram: "https://t.me/david_manager",
      email: "mailto:david@example.com",
    },
    skills: [
      { name: "Project Management", level: 90 },
      { name: "Agile/Scrum", level: 85 },
      { name: "Team Leadership", level: 80 },
    ],
    experience: [
      {
        id: 1,
        position: "Project Manager",
        company: "InnovateTech",
        period: "2020 - Present",
        description: "Управление проектами и командами разработки",
      },
      {
        id: 2,
        position: "Scrum Master",
        company: "TechSolutions",
        period: "2018 - 2020",
        description: "Внедрение Agile-практик и координация команд",
      },
    ],
    education: [
      {
        id: 1,
        degree: "Магистр управления проектами",
        institution: "Московский государственный университет",
        period: "2016 - 2020",
      },
    ],
    roadmap: [
      { year: 2020, title: 'Junior PM', description: 'Project Coordination', achievements: ['First project', 'Agile basics'] },
      { year: 2021, title: 'Project Manager', description: 'Full Project Cycle', achievements: ['5 projects', 'Team building'] },
      { year: 2022, title: 'Senior PM', description: 'Strategic Planning', achievements: ['10+ projects', 'Process optimization'] },
      { year: 2023, title: 'PM Lead', description: 'Portfolio Management', achievements: ['Multiple teams', 'Strategy'] },
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/david-gabyshov", label: "LinkedIn" },
    ]
  },
  {
    id: "698cc71b-75de-4123-ae34-9281c24ad1bf",
    name: "Стручков Радислав",
    position: "Project Manager",
    description: "Организует рабочие процессы и коммуникацию в команде. Стремлюсь к оптимизации рабочих процессов.",
    image: "/images/team/radislav.jpg",
    profilePath: "radislav",
    socialLinks: {
      phone: "tel:+79997654321",
      telegram: "https://t.me/radislav_manager",
      email: "mailto:radislav@example.com",
    },
    skills: [
      { name: "Project Management", level: 85 },
      { name: "Agile/Scrum", level: 80 },
      { name: "Team Coordination", level: 80 },
    ],
    experience: [
      {
        id: 1,
        position: "Project Manager",
        company: "TechTrend",
        period: "2021 - Present",
        description: "Координация проектов и управление командами",
      },
      {
        id: 2,
        position: "Assistant Project Manager",
        company: "StartUpLab",
        period: "2019 - 2021",
        description: "Поддержка управления проектами и документация",
      },
    ],
    education: [
      {
        id: 1,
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
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/radislav-struchkov", label: "LinkedIn" },
    ]
  },
  {
    id: "6",
    name: "Аргунов Айсен",
    position: "Project Manager",
    description: "Организует рабочие процессы и коммуникацию в команде. Фокусируюсь на эффективной коммуникации.",
    image: "/images/team/aysen.jpg",
    profilePath: "aysen",
    socialLinks: {
      phone: "tel:+79997654321",
      telegram: "https://t.me/aysen_manager",
      email: "mailto:aysen@example.com",
    },
    skills: [
      { name: "Project Management", level: 88 },
      { name: "Agile/Scrum", level: 82 },
      { name: "Stakeholder Management", level: 85 },
    ],
    experience: [
      {
        id: 1,
        position: "Project Manager",
        company: "FutureTech",
        period: "2020 - Present",
        description: "Управление проектами и взаимодействие с заинтересованными сторонами",
      },
      {
        id: 2,
        position: "Business Analyst",
        company: "ConsultingGroup",
        period: "2018 - 2020",
        description: "Анализ требований и коммуникация с клиентами",
      },
    ],
    education: [
      {
        id: 1,
        degree: "Магистр управления проектами",
        institution: "Якутский государственный университет",
        period: "2016 - 2020",
      },
    ],
    roadmap: [
      { year: 2020, title: 'Business Analyst', description: 'Requirements Analysis', achievements: ['Process mapping', 'Documentation'] },
      { year: 2021, title: 'Project Manager', description: 'Project Delivery', achievements: ['5 projects', 'Stakeholder relations'] },
      { year: 2022, title: 'Senior PM', description: 'Strategic Communication', achievements: ['10+ projects', 'Client satisfaction'] },
      { year: 2023, title: 'PM Lead', description: 'Team Excellence', achievements: ['Team growth', 'Best practices'] },
    ],
    contact: [
      { id: "1", type: "linkedin", value: "https://linkedin.com/in/aysen-argunov", label: "LinkedIn" },
    ]
  },
];