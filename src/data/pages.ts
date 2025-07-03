import Hero from '../components/sections/Hero';
import OurProjects from '../components/sections/OurProjects';
import Top5 from '../components/sections/Top5';
import AboutUs from '../components/sections/AboutUs';
import Register from '../components/sections/Register';
import Login from '../components/sections/Login';
import OurStack from '../components/sections/OurStack';
import OurTeam from '../components/sections/OurTeam';
import RenatProfile from '../components/sections/RenatProfile';
import ProjectsPage from '../components/sections/ProjectsPage';
import ProjectDetailsPage from '../components/sections/ProjectDetailsPage';
import cmpsite from '../components/sections/cmpsite'
import { Profiler } from 'react';
import Companies from '../components/sections/companies';
import { employers } from './companies';
import CompaniesPage from '../components/pages/CompaniesPage';
import Tasks from '../components/pages/Tasks';
import OurProjectsMainPage from '../components/sections/OurProjectsMainPage';

export interface Page {
  name: string;
  path: string;
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
  showInSidebar?: boolean;
  subPages?: Page[];
}

import { Params } from 'react-router-dom';

export interface PageRoute {
  path: string;
  name?: string;
  breadcrumb?: (params: Params<string>) => string;
  subPages?: PageRoute[];
}

export const pages: Page[] = [
	{
    name: 'Задачи',
    path: '/Tasks',
    components: [Tasks],
    tags: ['teal-accent'],
    showInSidebar: true,
  },
  {
    name: 'Главная',
    path: '/',
    components: [Hero, OurProjectsMainPage, Top5],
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
        subPages: [
          {
            name: 'Сайт компании',
            path: '/projects/cmpsite',
            components: [cmpsite],
            showInSidebar: true,
            tags: [],
          },
        ],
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
    components: [Companies],
    showInSidebar: true,
    subPages: employers.map((employer) => (
		{
      name: employer.name,
      path: `/companies/${employer.name}`,
      components: [CompaniesPage], // или EmployerPage, если создашь отдельный компонент
      showInSidebar: true,
      subPages: [
        {
          name: 'Проекты',
          path: `/companies/${employer.name}/projects`,
          components: [ProjectsPage],
          showInSidebar: true,
        },
      ],
    })),
  },
];
