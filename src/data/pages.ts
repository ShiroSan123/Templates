import Hero from '../components/sections/Hero';
import OurProjects from '../components/sections/OurProjects';
import Top5 from '../components/sections/Top5';
import AboutUs from '../components/sections/AboutUs';
import Register from '../components/sections/Register';
import Login from '../components/sections/Login';
import OurStack from '../components/sections/OurStack';
import OurTeam from '../components/sections/OurTeam';
import Profile from '../components/sections/Profile';
import ProjectDetailPage from '../components/sections/LoryDetailedProject';
import Tasks from '../components/pages/Tasks';
import CompaniesListPage from '../components/sections/CompaniesListPage';
import { Params } from 'react-router-dom';
import CompanyProfilePage from '../components/sections/CompanyProfilePage';
import ProjectsPage from '../components/sections/ProjectsPage';
import ProjectsDetailedPage from '../components/sections/ProjectDetailsPage';
import OurProjectsMainPage from '../components/sections/OurProjectsMainPage';

export interface Page {
  name: string;
  path: string;
  pathSidebar?: string; // ✅ Добавь эту строку
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
  showInSidebar?: boolean;
  subPages?: Page[];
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
            showInSidebar: true,
            subPages: [
              {
                name: 'Профиль',
                path: '/about-us/team/:id',
                components: [Profile],
                showInSidebar: false,
              },
            ],
          },
          {
            name: 'Наш стэк',
            path: '/about-us/stack',
            components: [OurStack],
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
            name: 'Проект',
            path: '/projects/:id',
            components: [ProjectDetailPage],
            showInSidebar: false,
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
    components: [CompaniesListPage],
    showInSidebar: true,
	},
	{
		name: 'Профиль компании',
		path: '/companies/:companySlug',
		components: [CompanyProfilePage],
		showInSidebar: false, // скрыт в сайдбаре, но видим в breadcrumbs
	},
	{
		name: 'Проекты компании',
		path: '/companies/:companySlug/projects',
		components: [ProjectsPage],
		showInSidebar: false,
	},
	{
		name: 'Детали проекта',
		path: '/companies/:companySlug/projects/:projectId',
		components: [ProjectsDetailedPage],
		showInSidebar: false,
	},
];

function filterSidebarPages(pages: Page[]): Page[] {
  return pages
    .filter(page => page.showInSidebar !== false)
    .map(page => ({
      ...page,
      subPages: page.subPages ? filterSidebarPages(page.subPages) : [],
    }));
}

export const sidebarPages: Page[] = filterSidebarPages(pages);