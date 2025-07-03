import Hero from '../components/sections/Hero';
import OurProjects from '../components/sections/OurProjects';
import Top5 from '../components/sections/Top5';
import AboutUs from '../components/sections/AboutUs';
import Register from '../components/sections/Register';
import Login from '../components/sections/Login';
import OurStack from '../components/sections/OurStack';
import OurTeam from '../components/sections/OurTeam';
import RenatProfile from '../components/sections/RenatProfile';
import companies from '../components/sections/companies';
import ProjectsPage from '../components/sections/Projects';
import ProjectDetailsPage from '../components/sections/ProjectDetailsPage';
import { Profiler } from 'react';

export interface Page {
  name: string;
  path: string;
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
  showInSidebar?: boolean;
  subPages?: Page[];
}

export const pages: Page[] = [
  {
    name: 'Главная',
    path: '/',
    components: [Hero, OurProjects, Top5],
    tags: ['gradient', 'teal-accent'],
    showInSidebar: true,
    subPages: [
      {
        name: 'О нас',
        path: '/about-us',
        components: [AboutUs],
        tags: ['teal-accent'],
        showInSidebar: true,
        subPages: [
          {
            name: 'Наша команда',
            path: '/about-us/team',
            components: [OurTeam],
            tags: ['glass', 'teal-accent'],
            showInSidebar: true,
          },
          {
            name: 'Наш стэк',
            path: '/about-us/stack',
            components: [OurStack],
            tags: ['glass', 'teal-accent'],
            showInSidebar: true,
          },
        ],
      },
      {
        name: 'Наши проекты',
        path: '/projects',
        components: [OurProjects],
        tags: ['teal-accent'],
        showInSidebar: true,
      },
      {
        name: 'Детали проекта',
        path: '/projects/:id',            // динамический маршрут
        components: [ProjectDetailsPage],
        showInSidebar: false,
      },
      {
        name: 'Команда',
        path: '/team',
        components: [AboutUs],
        tags: ['teal-accent'],
        showInSidebar: true,
        subPages: [
          {
            name: 'ShiruiSan',
            path: '/team/ShiruiSan',
            components: [RenatProfile],
            showInSidebar: true,
            tags: [],
          },
        ],
      },
    ],
  },
  {
    name: 'Регистрация',
    path: '/register',
    components: [Register],
    tags: ['teal-accent'],
    showInSidebar: false,
  },
  {
    name: 'Вход',
    path: '/login',
    components: [Login],
    tags: ['teal-accent'],
    showInSidebar: false,
  },
  {
    name: 'Компании',
    path: '/companies',
    components: [companies],
    tags: ['gradient', 'teal-accent'],
    showInSidebar: true,
    subPages: [
      {
        name: 'Проекты TechSolutions Inc.',
        path: '/companies/:companyId/projects',   // список
        components: [ProjectsPage],
        tags: ['teal-accent'],
        showInSidebar: true,
        subPages: [
          {
            name: 'Project details',
            path: '/companies/:companyId/projects/:id', // детали
            components: [ProjectDetailsPage],
            showInSidebar: true,
            tags: [],
          },
        ],
        
      },
      {
        name: 'Проекты WebInnovations.',
        path: '/companies/:companyId/projects',   // список
        components: [ProjectsPage],
        tags: ['teal-accent'],
        showInSidebar: true,
        subPages: [
          {
            name: 'Project details',
            path: '/companies/:companyId/projects/:id', // детали
            components: [ProjectDetailsPage],
            showInSidebar: true,
            tags: [],
          },
        ],
        
      },
      {
        name: 'Проекты DigitalAgency.',
        path: '/companies/:companyId/projects',   // список
        components: [ProjectsPage],
        tags: ['teal-accent'],
        showInSidebar: true,
        subPages: [
          {
            name: 'Project details',
            path: '/companies/:companyId/projects/:id', // детал
            components: [ProjectDetailsPage],
            showInSidebar: true,
            tags: [],
          },
        ],
        
      },
    ],
  },
];
