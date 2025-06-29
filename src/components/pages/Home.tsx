import React from 'react';
import Hero from '../sections/Hero';
import OurProjects from '../sections/OurProjects';
import Top5 from '../sections/Top5';

const Home: React.FC = () => {
  return (
    <div>
      <Hero />
      <OurProjects />
      <Top5 />
    </div>
  );
};

export default Home;