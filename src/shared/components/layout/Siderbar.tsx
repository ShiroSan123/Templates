import React, { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon, BellIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';
import { useAppContext } from '@/app/AppContext';
import type { SidebarProps } from '../../types';
import { sidebarPages, isPage, Page } from '../../../data/pages';
import NotificationsCenter from './Notification';

interface PageItemProps {
  page: unknown;
  setActiveSection: (section: string) => void;
  depth?: number;
  searchQuery?: string;
  darkMode?: boolean;
  onLinkClick?: () => void;   // <-- добавлено
}

const PageItem: React.FC<PageItemProps> = ({ 
  page, 
  setActiveSection, 
  depth = 0, 
  searchQuery = '',
  darkMode = false, 
	onLinkClick,
}) => {
  const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});

  if (!isPage(page)) return null;

  const toggleSubMenu = (pageName: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [pageName]: !prev[pageName],
    }));
  };

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text;

    const index = text.toLowerCase().indexOf(query.toLowerCase());
    if (index === -1) return text;

    return (
      <>
        {text.substring(0, index)}
        <span className={darkMode ? "bg-yellow-600 text-white" : "bg-yellow-200"}>
          {text.substring(index, index + query.length)}
        </span>
        {text.substring(index + query.length)}
      </>
    );
  };

  return (
    <div key={page.name}>
      <div className="flex items-center justify-between">
        <Link
          to={page.pathSidebar || page.path}
          className={`block py-2 px-3 ${
            darkMode 
              ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
              : 'text-gray-700 hover:text-[--neutral-teal] hover:bg-gray-100'
          } rounded-2xl transition-colors duration-300 flex-1 ${
            depth > 0 ? 'text-sm ml-4' : ''
          }`}
          onClick={() => {
						setActiveSection(page.name);
						if (onLinkClick) onLinkClick();
					}}
        >
          {searchQuery ? highlightMatch(page.name, searchQuery) : page.name}
        </Link>
        {page.subPages && page.subPages.length > 0 && (
          <button
            className={`px-2 py-2 ${
              darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-[--neutral-teal]'
            } transition-colors duration-300`}
            onClick={() => toggleSubMenu(page.name)}
          >
            {openSubMenus[page.name] ? (
              <ChevronUpIcon className="h-4 w-4" />
            ) : (
              <ChevronDownIcon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
      {page.subPages && (openSubMenus[page.name] || searchQuery) && (
        <div className="ml-4 mt-1 flex flex-col gap-2 animate-slide-down">
          {page.subPages.filter(isPage).map((subPage) => (
            <PageItem
              key={subPage.name}
              page={subPage}
              setActiveSection={setActiveSection}
              depth={depth + 1}
              searchQuery={searchQuery}
              darkMode={darkMode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ 
  setActiveSection, 
  toggleProfile,
  darkMode = false,
	onLinkClick 
}) => {
  const authContext = useContext(AuthContext);
  const { settings } = useAppContext();
  const isAuthenticated = !!authContext?.user;
  const userName = authContext?.user?.name || '';
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  const filteredPages = useMemo(() => {
    if (!searchQuery) return sidebarPages;

    const searchLower = searchQuery.toLowerCase();

    const filterPages = (pages: unknown[]): Page[] => {
      return pages
        .filter(isPage)
        .filter(page =>
          page.name.toLowerCase().includes(searchLower) ||
          (page.subPages && filterPages(page.subPages).length > 0))
        .map(page => ({
          ...page,
          subPages: page.subPages ? filterPages(page.subPages) : [],
        }));
    };

    return filterPages(sidebarPages);
  }, [searchQuery]);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  // Use the darkMode prop or fall back to settings.darkMode
  const currentDarkMode = darkMode ?? settings.darkMode;

  return (
    <div className={`w-full ${
      currentDarkMode 
        ? 'bg-gray-800 border-gray-700' 
        : 'bg-white border-gray-300'
    } md:w-64 h-full md:fixed md:h-screen shadow-lg border-r flex flex-col transition-colors duration-300`}>
      <div className="p-6">
        <h1 className={`text-2xl font-bold font-orbitron ${
          currentDarkMode ? 'text-teal-400' : 'text-[--neutral-teal]'
        }`}>Lory.co</h1>

        <div className="mt-4 relative">
          <div className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${
            currentDarkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            <MagnifyingGlassIcon className="h-5 w-5" />
          </div>
          <input
            type="text"
            placeholder="Поиск страниц..."
            className={`block w-full pl-10 pr-3 py-2 border ${
              currentDarkMode 
                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-teal-500' 
                : 'border-gray-300 focus:ring-[--neutral-teal]'
            } rounded-2xl focus:outline-none focus:ring-2 focus:border-transparent`}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <nav className="mt-6 flex flex-col gap-2">
          {filteredPages.filter(isPage).map((page) => (
            <PageItem
              key={page.name}
              page={page}
              setActiveSection={setActiveSection}
              searchQuery={searchQuery}
              darkMode={currentDarkMode}
							onLinkClick={onLinkClick}
            />
          ))}

          {filteredPages.length === 0 && (
            <div className={`text-center py-4 ${
              currentDarkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>
              Ничего не найдено
            </div>
          )}
        </nav>
      </div>
      
      <div className="mt-auto p-6">
        <div className="flex items-center justify-between gap-2">
          {isAuthenticated && (
            <button
              onClick={toggleNotifications}
              className={`p-2 rounded-full ${
                currentDarkMode 
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700' 
                  : 'text-gray-600 hover:text-[--neutral-teal] hover:bg-gray-100'
              } transition-colors duration-300 relative`}
              aria-label="Уведомления"
            >
              <BellIcon className="h-5 w-5" />
              <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-red-500"></span>
            </button>
          )}
          
          {isAuthenticated ? (
            <button
              className={`py-2 px-3 rounded-2xl font-semibold font-inter ${
                currentDarkMode
                  ? 'text-gray-300 hover:text-white hover:bg-gray-700'
                  : 'text-gray-700 hover:text-[--neutral-teal] hover:bg-gray-100'
              } transition-colors duration-300 text-left flex-1`}
              onClick={toggleProfile}
            >
              Привет, {userName}!
            </button>
          ) : (
            <Link
              to="/login"
              className={`py-2 px-3 rounded-2xl text-center block transition-all duration-300 flex-1 ${
                currentDarkMode
                  ? 'bg-teal-600 hover:bg-teal-700 text-white'
                  : 'bg-[--neutral-teal] hover:bg-teal-600 text-white'
              }`}
              onClick={() => setActiveSection('Вход')}
            >
              Авторизоваться
            </Link>
          )}
        </div>
      </div>

      {/* Notifications Panel */}
      {showNotifications && (
        <div className={`absolute right-0 bottom-16 mb-2 mr-2 w-72 rounded-lg shadow-xl border z-10 ${
          currentDarkMode 
            ? 'bg-gray-800 border-gray-700' 
            : 'bg-white border-gray-200'
        }`}>
          <NotificationsCenter darkMode={currentDarkMode} />
        </div>
      )}
    </div>
  );
};

export default Sidebar;