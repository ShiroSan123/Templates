import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Siderbar';
import Breadcrumbs from './Breadcrumbs';
import ProfilePanel from '../../../widgets/ProfilePanel';
import { MinusIcon, UserIcon } from '@heroicons/react/24/outline';
import type { MainLayoutProps } from '../../types';

const MainLayout: React.FC<MainLayoutProps> = ({
  activeSection,
  setActiveSection,
  children,
}) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  const toggleProfile = () => setIsProfileOpen((prev) => !prev);
  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  useEffect(() => {
    const handler = () => {
      if (location.pathname === '/') setActiveSection('Главная');
    };
    window.addEventListener('updateActiveSection', handler);
    return () => window.removeEventListener('updateActiveSection', handler);
  }, [location.pathname, setActiveSection]);

  return (
    <div className="min-h-screen bg-[--neutral-offwhite] flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white shadow sticky top-0 z-20">
        <button onClick={toggleSidebar}>
          <MinusIcon className="h-6 w-6 text-[--neutral-darkgray]" />
        </button>
        <h1 className="text-xl font-bold text-[--neutral-teal]">Lory.co</h1>
        <button onClick={toggleProfile}>
          <UserIcon className="h-6 w-6 text-[--neutral-darkgray]" />
        </button>
      </div>

      {/* Sidebar Desktop */}
      <div className="hidden md:block">
        <Sidebar setActiveSection={setActiveSection} toggleProfile={toggleProfile} />
      </div>

      {/* Sidebar Drawer Mobile */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-30 flex">
          <div className="fixed inset-0" onClick={toggleSidebar}></div>
          <div className="relative bg-[--neutral-lightgray] w-4/5 max-w-xs h-full shadow-lg animate-slide-in-left">
            <Sidebar setActiveSection={setActiveSection} toggleProfile={() => {
              toggleProfile();
              toggleSidebar();
            }} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col md:ml-64">
        <Breadcrumbs activeSection={activeSection} currentPath={location.pathname} />
        <div className="p-4 sm:p-6 flex-1">{children}</div>
      </div>

      {/* Profile Panel */}
			{isProfileOpen && (
				<div className="fixed inset-0 z-40 flex justify-end">
					<div
						className="absolute inset-0 bg-[rgba(0,0,0,0.5)] backdrop-blur-sm"
						onClick={toggleProfile}
					></div>
					<div className="w-80 bg-glass text-[--neutral-darkgray] h-screen p-6 flex flex-col animate-slide-in-right">
						<ProfilePanel isOpen={isProfileOpen} toggleProfile={toggleProfile} />
					</div>
				</div>
			)}
    </div>
  );
};

export default MainLayout;
