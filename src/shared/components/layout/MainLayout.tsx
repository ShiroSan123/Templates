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
	const [isSidebarVisible, setIsSidebarVisible] = useState(false);
	const [isProfileVisible, setIsProfileVisible] = useState(false);
  const location = useLocation();

  const toggleProfile = () => {
		if (isProfileOpen) {
			setIsProfileOpen(false);
			setTimeout(() => setIsProfileVisible(false), 300);
		} else {
			setIsProfileVisible(true);
			setTimeout(() => setIsProfileOpen(true), 10);
		}
	};
  const toggleSidebar = () => {
		if (isSidebarOpen) {
			setIsSidebarOpen(false);
			setTimeout(() => setIsSidebarVisible(false), 300); // 300ms = длительность анимации
		} else {
			setIsSidebarVisible(true);
			setTimeout(() => setIsSidebarOpen(true), 10); // небольшая задержка для применения класса
		}
	};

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
      {isSidebarVisible && (
				<div className="fixed inset-0 z-30 flex md:hidden">
					<div className="fixed inset-0" onClick={toggleSidebar}></div>
					<div
						className={`relative w-4/5 max-w-xs h-full shadow-lg transform transition-transform duration-300 ${
							isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
						}`}
					>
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
			{isProfileVisible && (
				<div className="fixed inset-0 z-40 flex justify-end">
					<div className="absolute inset-0" onClick={toggleProfile}></div>
					<div
						className={`w-4/5 sm:w-80 text-[--neutral-darkgray] h-screen flex flex-col transform transition-transform duration-300 ${
							isProfileOpen ? 'translate-x-0' : 'translate-x-full'
						}`}
					>
						<ProfilePanel isOpen={isProfileOpen} toggleProfile={toggleProfile} />
					</div>
				</div>
			)}
    </div>
  );
};

export default MainLayout;
