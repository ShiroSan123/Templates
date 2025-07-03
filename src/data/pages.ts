import Hero from '../components/sections/Hero';
import OurProjects from '../components/sections/OurProjects';
import Top5 from '../components/sections/Top5';
import AboutUs from '../components/sections/AboutUs';
import Register from '../components/sections/Register';
import Login from '../components/sections/Login';
import OurStack from '../components/sections/OurStack';
import OurTeam from '../components/sections/OurTeam';
import Profile from '../components/sections/Profile';
import ProjectsPage from '../components/sections/ProjectsPage';
import ProjectDetailsPage from '../components/sections/ProjectDetailsPage';
import cmpsite from '../components/sections/cmpsite';
import Companies from '../components/sections/companies';
import { employers } from './companies';
import CompaniesPage from '../components/pages/CompaniesPage';
import Tasks from '../components/pages/Tasks';
import { teamMembers } from './teamData';
import { Params } from 'react-router-dom';

export interface Page {
  name: string;
  path: string;
  pathSidebar?: string; // NEW
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
  showInSidebar?: boolean;
  subPages?: Page[];
}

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
        path: '/projects/:id',
        components: [ProjectDetailsPage],
        showInSidebar: false,
      },
      {
        name: 'Команда',
        path: '/team',
        components: [OurTeam],
        showInSidebar: true,
        subPages: [
					{
						name: 'Профиль',
						path: '/team/:id', // оставить для роутинга
						components: [Profile],
						showInSidebar: false, // скрыт в Sidebar, но нужен в Routes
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
    subPages: employers.map((employer) => ({
      name: employer.name,
      path: `/companies/${employer.name}`,
      components: [CompaniesPage],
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

// ✅ функция для sidebarPages

function filterSidebarPages(pages: Page[]): Page[] {
  return pages
    .filter(page => page.showInSidebar !== false)
    .map(page => ({
      ...page,
      subPages: page.subPages ? filterSidebarPages(page.subPages) : [],
    }));
}

export const allRoutes: Page[] = pages; // все для роутинга
export const sidebarPages: Page[] = filterSidebarPages(pages); // только для сайдбара
