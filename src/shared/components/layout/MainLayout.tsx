import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSlidingPanels } from '../../hooks/useSlidingPanels';
import Sidebar from './Sidebar/Siderbar';
import Breadcrumbs from './Breadcrumbs';
import ProfilePanel from '../../../widgets/ProfilePanel';
import { MinusIcon, UserIcon } from '@heroicons/react/24/outline';
import type { MainLayoutProps } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useAppContext } from '@/app/AppContext';

const MainLayout: React.FC<MainLayoutProps> = ({
  activeSection,
  setActiveSection,
  children,
}) => {
  const {
    isSidebarOpen,
    isSidebarVisible,
    isProfileOpen,
    isProfileVisible,
    toggleSidebar,
    toggleProfile,
  } = useSlidingPanels();

  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { settings } = useAppContext();

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);

  useEffect(() => {
    const handler = () => {
      if (location.pathname === '/') setActiveSection('Главная');
    };
    window.addEventListener('updateActiveSection', handler);
    return () => window.removeEventListener('updateActiveSection', handler);
  }, [location.pathname, setActiveSection]);

  const handleUserIconClick = () => {
    if (user) {
      // На мобиле иконка открывает правую панель профиля
      toggleProfile();
    } else {
      navigate('/login');
    }
  };

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row relative ${
        settings.darkMode ? 'dark bg-gray-900' : 'bg-[--neutral-offwhite]'
      }`}
    >
      {/* Mobile Top Bar */}
      <div
        className={`md:hidden flex items-center justify-between p-4 ${
          settings.darkMode ? 'bg-gray-800' : 'bg-white'
        } shadow sticky top-0 z-20`}
      >
        <button onClick={toggleSidebar} aria-label="Меню">
          <MinusIcon
            className={`h-6 w-6 ${
              settings.darkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'
            }`}
          />
        </button>

        <h1
          className={`text-xl font-bold ${
            settings.darkMode ? 'text-gray-100' : 'text-[--neutral-teal]'
          }`}
        >
          Lory.co
        </h1>

        <button onClick={handleUserIconClick} aria-label="Профиль">
          <UserIcon
            className={`h-6 w-6 ${
              settings.darkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'
            }`}
          />
        </button>
      </div>

      {/* Sidebar Desktop */}
      <div className="hidden md:block fixed z-50">
        <Sidebar
          setActiveSection={setActiveSection}
          toggleProfile={toggleProfile}
          darkMode={settings.darkMode}
          isExpanded={isSidebarExpanded}
          setIsExpanded={setIsSidebarExpanded}
          onLinkClick={toggleSidebar}
        />
      </div>

      {/* Sidebar Drawer Mobile */}
      {isSidebarVisible && !isProfileVisible && (
        <div className="fixed inset-0 z-[100] flex md:hidden">
          <div className="fixed inset-0" onClick={toggleSidebar}></div>
          <div
            className={`relative w-auto max-w-xs h-full shadow-lg transform transition-transform duration-300 ${
              isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
            } ${settings.darkMode ? 'bg-gray-800' : 'bg-white'}`}
          >
            <Sidebar
              setActiveSection={setActiveSection}
              toggleProfile={toggleProfile}
              darkMode={settings.darkMode}
              onLinkClick={toggleSidebar}
              isExpanded
              setIsExpanded={() => {}}
            />
          </div>
        </div>
      )}

      <div
        className={`flex-1 flex flex-col transition-all duration-300 ease-in-out z-0 ${
          isSidebarExpanded ? 'md:ml-70' : 'md:ml-20'
        } ${settings.darkMode ? 'dark:bg-gray-900' : 'bg-[--neutral-offwhite]'}`}
      >
        <Breadcrumbs
          activeSection={activeSection}
          currentPath={location.pathname}
          darkMode={settings.darkMode}
        />
        <div className="flex-1">{children}</div>
      </div>

      {/* ---------- NEW: Right-edge Profile toggle (Desktop) ---------- */}
      <button
        type="button"
        onClick={toggleProfile}
        aria-label="Открыть панель профиля"
        className={`
          hidden md:flex items-center justify-center
          fixed right-0 top-1/3 z-40
          h-12 w-10 rounded-l-2xl shadow
          transition-transform duration-200 hover:translate-x-[-2px]
          ${settings.darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-700'}
          border ${settings.darkMode ? 'border-gray-700' : 'border-gray-200'}
        `}
        style={{ transform: 'translateX(0)' }}
      >
        <UserIcon className="h-6 w-6" />
      </button>
      {/* -------------------------------------------------------------- */}

      {/* Profile Panel */}
      {isProfileVisible && !isSidebarVisible && (
        <div className="fixed inset-0 z-40 flex justify-end">
          <div className="absolute inset-0" onClick={toggleProfile}></div>
          <div
            className={`w-4/5 sm:w-80 h-screen flex flex-col transform transition-transform duration-300 ${
              isProfileOpen ? 'translate-x-0' : 'translate-x-full'
            } ${settings.darkMode ? 'bg-gray-800' : 'bg-white'}`}
          >
            <ProfilePanel darkMode={settings.darkMode} />
          </div>
        </div>
      )}
    </div>
  );
};

export default MainLayout;
