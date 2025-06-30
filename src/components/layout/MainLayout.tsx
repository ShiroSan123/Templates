import React, { useState } from 'react';
import Sidebar from './Siderbar';
import Breadcrumbs from './Breadcrumbs';
import ProfilePanel from './ProfilePanel';
import type { MainLayoutProps } from '../../types';

const MainLayout: React.FC<MainLayoutProps> = ({ activeSection, setActiveSection, children }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleProfile = () => {
    setIsProfileOpen((prev) => !prev);
  };

  return (
    <div className="flex min-h-screen bg-[--neutral-offwhite]">
      <Sidebar setActiveSection={setActiveSection} toggleProfile={toggleProfile} />
      <div className="ml-64 flex-1 flex flex-col bg-[--neutral-offwhite]">
        <Breadcrumbs activeSection={activeSection} />
        <div className="p-6 flex-1">{children}</div>
      </div>
      <ProfilePanel isOpen={isProfileOpen} toggleProfile={toggleProfile} />
    </div>
  );
};

export default MainLayout;