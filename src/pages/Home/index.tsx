import React from 'react';
import { useAppContext } from '@/app/AppContext';
// Sections
import Hero from '@/sections/Hero';
import OurProjectsMainPage from '@/sections/OurProjectsMainPage';
import Top5 from '@/sections/Top5';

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