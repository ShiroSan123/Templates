import React from 'react';
// Sections
import Hero from '@/sections/Hero';
import OurProjectsMainPage from '@/sections/OurProjectsMainPage';
import Top5 from '@/sections/Top5';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <OurProjectsMainPage />
      <Top5 />
    </div>
  );
};

export default Home;