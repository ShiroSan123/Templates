import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Siderbar';
import Breadcrumbs from './Breadcrumbs';
import ProfilePanel from './ProfilePanel';
import type { MainLayoutProps } from '../../types';

const MainLayout: React.FC<MainLayoutProps> = ({ activeSection, setActiveSection, children }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();

  const toggleProfile = () => {
    setIsProfileOpen((prev) => !prev);
  };

  // Обновляем activeSection при клике на "Главная"
  useEffect(() => {
    const handleUpdateActiveSection = () => {
      if (location.pathname === '/') {
        setActiveSection('Главная');
      }
    };
    window.addEventListener('updateActiveSection', handleUpdateActiveSection);
    return () => window.removeEventListener('updateActiveSection', handleUpdateActiveSection);
  }, [location.pathname, setActiveSection]);

  return (
    <div className="flex min-h-screen bg-[--neutral-offwhite]">
      <Sidebar setActiveSection={setActiveSection} toggleProfile={toggleProfile} />
      <div className="ml-64 flex-1 flex flex-col bg-[--neutral-offwhite]">
        <Breadcrumbs activeSection={activeSection} currentPath={location.pathname} />
        <div className="p-6 flex-1">{children}</div>
      </div>
      <ProfilePanel isOpen={isProfileOpen} toggleProfile={toggleProfile} />
    </div>
  );
};

export default MainLayout;