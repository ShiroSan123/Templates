import React from 'react';
import { useAppContext } from '@/app/AppContext';
// Sections
import Hero from '@/pages/Home/components/Hero';
import OurProjectsMainPage from '@/pages/Home/components/OurProjectsMainPage';
import Top5 from '@/pages/Home/components/Top5';

const Home: React.FC = () => {
  const { settings } = useAppContext();

  return (
    <div className={`min-h-screen ${settings.darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      <Hero />
      <OurProjectsMainPage />
      <Top5 />
    </div>
  );
};

export default Home;