import Hero from '../components/sections/Hero';
import OurProjects from '../components/sections/OurProjects';
import Top5 from '../components/sections/Top5';
import AboutUs from '../components/sections/AboutUs';
import Register from '../components/sections/Register';
import Login from '../components/sections/Login';

export interface Page {
  name: string;
  path: string;
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
}

export const pages: Page[] = [
  {
    name: 'Главная',
    path: '/',
    components: [Hero, OurProjects, Top5],
    tags: ['gradient', 'teal-accent'],
  },
  {
    name: 'О нас',
    path: '/about-us',
    components: [AboutUs],
    tags: ['coral-accent'],
  },
  {
    name: 'Регистрация',
    path: '/register',
    components: [Register],
    tags: ['teal-accent'],
  },
  {
    name: 'Вход',
    path: '/login',
    components: [Login],
    tags: ['teal-accent'],
  },
];