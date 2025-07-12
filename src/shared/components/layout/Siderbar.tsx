import React, { useContext, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';
import type { SidebarProps } from '../../types';
import { sidebarPages, isPage, Page } from '../../../data/pages';
import NotificationsCenter from './Notification';

const getRelevanceScore = (text: string, query: string): number => {
  const textLower = text.toLowerCase();
  const queryLower = query.toLowerCase();

  if (textLower.startsWith(queryLower)) return 0;
  if (textLower.includes(queryLower)) return 1;

  let minDistance = Infinity;
  for (let i = 0; i <= textLower.length - queryLower.length; i++) {
    let distance = 0;
    for (let j = 0; j < queryLower.length; j++) {
      if (textLower[i + j] !== queryLower[j]) distance++;
    }
    if (distance < minDistance) minDistance = distance;
  }

  return 2 + minDistance / queryLower.length;
};

const PageItem: React.FC<{
  page: unknown;
  setActiveSection: (section: string) => void;
  depth?: number;
  searchQuery?: string;
}> = ({ page, setActiveSection, depth = 0, searchQuery = '' }) => {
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
        <span className="bg-yellow-200">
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
          className={`block py-2 px-3 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-2xl subtle-glow transition-colors duration-300 flex-1 ${depth > 0 ? 'text-sm ml-4' : ''}`}
          onClick={() => setActiveSection(page.name)}
        >
          {searchQuery ? highlightMatch(page.name, searchQuery) : page.name}
        </Link>
        {page.subPages && page.subPages.length > 0 && (
          <button
            className="px-2 py-2 text-[--neutral-darkgray] hover:text-[--neutral-teal] transition-colors duration-300"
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
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ setActiveSection, toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const isAuthenticated = !!authContext?.user;
  const userName = authContext?.user?.name || '';
  const [searchQuery, setSearchQuery] = useState('');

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
  }, [searchQuery, sidebarPages]);

  return (
    <div className="w-full bg-neutral-200 md:bg-white md:w-64 text-[--neutral-darkgray] h-full md:fixed md:h-screen shadow-lg border-r border-gray-300 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-orbitron text-[--neutral-teal]">Lory.co</h1>

        <div className="mt-4 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Поиск страниц..."
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[--neutral-teal] focus:border-transparent"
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
            />
          ))}

          {filteredPages.length === 0 && (
            <div className="text-center py-4 text-gray-500">
              Ничего не найдено
            </div>
          )}
        </nav>
      </div>
      
      <div className="mt-auto p-6">
        <div className="flex items-center justify-between">
          <NotificationsCenter />
          
          {isAuthenticated ? (
            <button
              className="py-2 px-3 rounded-2xl text-[--neutral-darkgray] font-semibold font-inter hover:text-[--neutral-teal] subtle-glow transition-colors duration-300 text-left"
              onClick={toggleProfile}
            >
              Привет, {userName}!
            </button>
          ) : (
            <Link
              to="/login"
              className="py-2 px-3 rounded-2xl text-center block transition-all duration-300"
              onClick={() => setActiveSection('Вход')}
            >
              Авторизоваться
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;