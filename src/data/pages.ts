// Sections
import Hero from '../pages/Home/components/Hero';
import OurProjects from '../sections/OurProjects';
import Top5 from '../pages/Home/components/Top5';
import AboutUs from '../sections/AboutUs';
import OurStack from '../sections/OurStack';
import OurTeam from '../sections/OurTeam';

// Pages
import Profile from '../pages/Profile/Profile';
import Login from '../features/auth/Login';
import Register from '../features/auth/Register';
import ProjectsDetailedPage from '../sections/ProjectDetailsPage';
import TasksPage from '../pages/Tasks';
import CompaniesListPage from '../features/companyManagement/CompaniesListPage';
import CompanyProfilePage from '../features/companyManagement/CompanyProfilePage';
import ProjectsPage from '../sections/Projects';
import OurProjectsMainPage from '../pages/Home/components/OurProjectsMainPage';
import ResetPassword from '../features/auth/ResetPassword';
import UpdatePassword from '../features/auth/UpdatePassword';
import LoryDetailedProject from '../sections/LoryDetailedProject';
import CalendarPage from '@/sections/Calendar';
import Dashboard from '@/shared/components/layout/Dashboard';
import NotificationsCenter from '@/shared/components/layout/Notification';
import SettingsPage from '@/app/SettingsPage';
import { Profiler } from 'react';
import ChatPage from '@/AI/components/ChatPage';
import AISettingsPage from '@/AI/components/AISettingsPage';
import Testimonials from '@/pages/Home/components/Testimonials';
import AboutUsTeaser from '@/pages/Home/components/AboutUsTeaser';
import ChatPageWithTheme from '@/AI/AIchatbot';
import InspectWrapper from '@/pages/InspectPage/InspectWrapper';

import HomePage from '@/pages/Home/components';

export interface Page {
  name: string;
  path: string;
  pathSidebar?: string;
  components: React.FC<{ tags?: string[] }>[];
  subComponents?: { [componentName: string]: React.FC<{ tags?: string[] }>[] };
  tags?: string[];
  showInSidebar?: boolean;
  subPages?: Page[];
	dynamic?: boolean;
}


export function isPage(obj: unknown): obj is Page {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'name' in obj && typeof (obj as any).name === 'string' &&
    'path' in obj && typeof (obj as any).path === 'string' &&
    'components' in obj && Array.isArray((obj as any).components) &&
    (!('subPages' in obj) || (Array.isArray((obj as any).subPages) && ((obj as any).subPages as unknown[]).every(isPage)))
  );
}	

function filterSidebarPages(pages: unknown[]): Page[] {
  return pages
    .filter(isPage)
    .filter(page => page.showInSidebar !== false)
    .map(page => ({
      ...page,
      subPages: page.subPages ? filterSidebarPages(page.subPages) : [],
    }));
}

export const pages: Page[] = [
  {
    name: 'Главная',
    path: '/',
    components: [HomePage],
    tags: [],
    showInSidebar: true,
    dynamic: false, // ⬅️ рендер через DynamicPage
    subPages: [
      {
        name: 'О нас',
        path: '/about-us',
        components: [AboutUs],
        tags: ['teal-accent'],
        showInSidebar: true,
        // dynamic: true, // ← включите при желании
        subPages: [
          {
            name: 'Наша команда',
            path: '/about-us/team',
            components: [OurTeam],
            showInSidebar: true,
            // dynamic: true,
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
            components: [LoryDetailedProject],
            showInSidebar: false,
          },
        ],
      },
    ],
  },
  {
    name: 'Задачи',
    path: '/Tasks',
    components: [TasksPage],
    tags: ['teal-accent'],
    showInSidebar: true,
    // dynamic: true,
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
    name: 'Профиль',
    path: '/profile',
    components: [Profile],
    tags: ['teal-accent'],
    showInSidebar: false,
  },
  {
    name: 'Отправить заявку для смены пароля',
    path: '/reset-password',
    components: [ResetPassword],
    tags: ['teal-accent'],
    showInSidebar: false,
  },
  {
    name: 'Сменить пароль',
    path: '/update-password',
    components: [UpdatePassword],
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
    showInSidebar: false,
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
  {
    name: 'Календарь',
    path: '/Calendar',
    components: [CalendarPage],
    tags: ['teal-accent'],
    showInSidebar: true,
    // dynamic: true,
  },
  {
    name: 'Приборная панель',
    path: '/Dashboard',
    components: [Dashboard],
    tags: ['teal-accent'],
    showInSidebar: true,
  },
  {
    name: 'Уведомления',
    path: '/Notification',
    components: [NotificationsCenter],
    tags: ['teal-accent'],
    showInSidebar: false,
  },
  {
    name: 'Настройки',
    path: '/SettingsPage',
    components: [SettingsPage],
    tags: ['teal-accent'],
    showInSidebar: true,
  },
  {
    name: 'Пометки',
    path: '/InspectPage',
    components: [InspectWrapper],
    tags: ['teal-accent'],
    showInSidebar: true,
  },
  {
    name: 'AI Чат',
    path: '/AIChatBot',
    components: [ChatPage],
    tags: ['teal-accent'],
    showInSidebar: true,
    dynamic: true, // ⬅️ рендер через DynamicPage
    subPages: [
      {
        name: 'Настройки AI Чата',
        path: '/AIChatBot/AIsettings',
        components: [AISettingsPage],
        showInSidebar: true,
        // dynamic: true,
      },
    ],
  },
];

export const sidebarPages: Page[] = filterSidebarPages(pages);
export const shouldUseDynamic = (page: Page) => page.dynamic === true;