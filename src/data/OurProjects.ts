// src/data/mockProjects.ts

import type { Project } from "../shared/types";

export const DBourProjects: Project[] = [
  {
    id: 1,
    user_id: 123,
    title: 'Сайт компании',
    short_description: 'Корпоративный сайт для IT-стартапа.',
    description:
      'Современный адаптивный сайт с интеграцией CRM и аналитикой. Поддерживает несколько языков и имеет удобную систему управления контентом.',
    status: 'completed',
    created_at: '2025-01-15T09:30:00Z',
    team_name: 'Frontend Team A',
    team_members: [
      { name: 'Александр Иванов', role: 'Frontend', avatar: 'https://i.pravatar.cc/150?u=alex' },
      { name: 'Мария Петрова', role: 'UI/UX', avatar: undefined },
      { name: 'Дмитрий Смирнов', role: 'QA', avatar: 'https://i.pravatar.cc/150?u=dima' },
    ],
    technologies: [
      { name: 'React', icon: '/icons/react.svg', link: 'https://react.dev' },
      { name: 'TypeScript', icon: '/icons/typescript.svg', link: 'https://www.typescriptlang.org' },
      { name: 'TailwindCSS', icon: '/icons/tailwindcss.svg', link: 'https://tailwindcss.com' },
    ],
    icon: '🌐',
    previewImage: 'https://via.placeholder.com/800x400?text=Project+Preview',
    features: [
      'Адаптивный дизайн',
      'Интеграция с CRM',
      'Поддержка нескольких языков',
      'CMS для редактирования контента',
    ],
    results: {
      users: '10,000+',
      languages: '5',
      uptime: '99.9%',
      feedback: 'Высокая удовлетворённость клиентов',
    },
  },
  {
    id: 2,
    user_id: 456,
    title: 'Мобильное приложение',
    short_description: 'Приложение для управления задачами.',
    description: 'Приложение под Android и iOS с синхронизацией данных в реальном времени.',
    status: 'in_progress',
    created_at: '2025-02-01T14:20:00Z',
    team_name: 'Mobile Devs',
    team_members: [
      { name: 'Иван Кузнецов', role: 'Android', avatar: undefined },
      { name: 'Ольга Соколова', role: 'iOS', avatar: 'https://i.pravatar.cc/150?u=olga' },
      { name: 'Егор Васильев', role: 'DevOps', avatar: undefined },
    ],
    technologies: [
      { name: 'React Native', icon: '/icons/react-native.svg', link: 'https://reactnative.dev' },
      { name: 'Redux', icon: '/icons/redux.svg', link: 'https://redux.js.org' },
      { name: 'Firebase', icon: '/icons/firebase.svg', link: 'https://firebase.google.com' },
    ],
    icon: '📱',
    previewImage: 'https://via.placeholder.com/800x400?text=Mobile+App',
    features: [
      'Поддержка Android и iOS',
      'Синхронизация в реальном времени',
      'Уведомления',
    ],
    results: {
      users: '5,000+',
      languages: '2',
      uptime: '99%',
      feedback: 'Положительные отзывы пользователей',
    },
  },
	{
    id: 1,
    user_id: 123,
    title: 'Сайт компании',
    short_description: 'Корпоративный сайт для IT-стартапа.',
    description:
      'Современный адаптивный сайт с интеграцией CRM и аналитикой. Поддерживает несколько языков и имеет удобную систему управления контентом.',
    status: 'completed',
    created_at: '2025-01-15T09:30:00Z',
    team_name: 'Frontend Team A',
    team_members: [
      { name: 'Александр Иванов', role: 'Frontend', avatar: 'https://i.pravatar.cc/150?u=alex' },
      { name: 'Мария Петрова', role: 'UI/UX', avatar: undefined },
      { name: 'Дмитрий Смирнов', role: 'QA', avatar: 'https://i.pravatar.cc/150?u=dima' },
    ],
    technologies: [
      { name: 'React', icon: '/icons/react.svg', link: 'https://react.dev' },
      { name: 'TypeScript', icon: '/icons/typescript.svg', link: 'https://www.typescriptlang.org' },
      { name: 'TailwindCSS', icon: '/icons/tailwindcss.svg', link: 'https://tailwindcss.com' },
    ],
    icon: '🌐',
    previewImage: 'https://via.placeholder.com/800x400?text=Project+Preview',
    features: [
      'Адаптивный дизайн',
      'Интеграция с CRM',
      'Поддержка нескольких языков',
      'CMS для редактирования контента',
    ],
    results: {
      users: '10,000+',
      languages: '5',
      uptime: '99.9%',
      feedback: 'Высокая удовлетворённость клиентов',
    },
  },
  {
    id: 2,
    user_id: 456,
    title: 'Мобильное приложение',
    short_description: 'Приложение для управления задачами.',
    description: 'Приложение под Android и iOS с синхронизацией данных в реальном времени.',
    status: 'in_progress',
    created_at: '2025-02-01T14:20:00Z',
    team_name: 'Mobile Devs',
    team_members: [
      { name: 'Иван Кузнецов', role: 'Android', avatar: undefined },
      { name: 'Ольга Соколова', role: 'iOS', avatar: 'https://i.pravatar.cc/150?u=olga' },
      { name: 'Егор Васильев', role: 'DevOps', avatar: undefined },
    ],
    technologies: [
      { name: 'React Native', icon: '/icons/react-native.svg', link: 'https://reactnative.dev' },
      { name: 'Redux', icon: '/icons/redux.svg', link: 'https://redux.js.org' },
      { name: 'Firebase', icon: '/icons/firebase.svg', link: 'https://firebase.google.com' },
    ],
    icon: '📱',
    previewImage: 'https://via.placeholder.com/800x400?text=Mobile+App',
    features: [
      'Поддержка Android и iOS',
      'Синхронизация в реальном времени',
      'Уведомления',
    ],
    results: {
      users: '5,000+',
      languages: '2',
      uptime: '99%',
      feedback: 'Положительные отзывы пользователей',
    },
  },
];
