import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import Home from './components/pages/Home';
import Hero from './components/sections/Hero';
import OurProjects from './components/sections/OurProjects';
import Top5 from './components/sections/Top5';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('Home');

  return (
    <BrowserRouter>
      <MainLayout activeSection={activeSection} setActiveSection={setActiveSection}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hero" element={<Hero />} />
          <Route path="/our-projects" element={<OurProjects />} />
          <Route path="/top-5" element={<Top5 />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
};

export default App;