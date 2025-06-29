import Hero from '../components/sections/Hero';
import OurProjects from '../components/sections/OurProjects';
import Top5 from '../components/sections/Top5';
import AboutUs from '../components/sections/AboutUs';

export interface Page {
  name: string;
  path: string;
  components: React.FC[];
}

export const pages: Page[] = [
  {
    name: 'Главная',
    path: '/',
    components: [Hero, OurProjects, Top5],
  },
	{
		name: 'О нас',
		path: '/AboutUs',
		components: [Hero],
	}
];