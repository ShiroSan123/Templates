import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { AuthContext } from '../../context/AuthContext';
import type { SidebarProps } from '../../types';
import { pages } from '../../data/pages';

// Рекурсивный компонент для рендеринга страниц и подстраниц
const PageItem: React.FC<{
  page: typeof pages[0];
  setActiveSection: (section: string) => void;
  depth?: number;
}> = ({ page, setActiveSection, depth = 0 }) => {
  const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});

  const toggleSubMenu = (pageName: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [pageName]: !prev[pageName],
    }));
  };

  return (
    <div key={page.name}>
      <div className="flex items-center justify-between">
        <Link
          to={page.path}
          className={`block py-2 px-3 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-2xl subtle-glow transition-colors duration-300 flex-1 ${depth > 0 ? 'text-sm ml-4' : ''}`}
          onClick={() => setActiveSection(page.name)}
        >
          {page.name}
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
      {page.subPages && openSubMenus[page.name] && (
        <div className={`ml-4 mt-1 flex flex-col gap-2 animate-slide-down`}>
          {page.subPages
            .filter((subPage) => subPage.showInSidebar !== false)
            .map((subPage) => (
              <PageItem
                key={subPage.name}
                page={subPage}
                setActiveSection={setActiveSection}
                depth={depth + 1}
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

  return (
    <div className="w-64 bg-[--neutral-lightgray] text-[--neutral-darkgray] h-screen fixed shadow-lg border-r border-gray-300 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-orbitron text-[--neutral-teal] ">Lory.co</h1>
        <nav className="mt-10 flex flex-col gap-2">
          {pages
            .filter((page) => page.showInSidebar !== false)
            .map((page) => (
              <PageItem key={page.name} page={page} setActiveSection={setActiveSection} />
            ))}
        </nav>
      </div>
      <div className="mt-auto p-6">
        {isAuthenticated ? (
          <button
            className="py-2 px-3 rounded-2xl text-[--neutral-darkgray] font-semibold font-inter hover:text-[--neutral-teal] subtle-glow transition-colors duration-300 w-full text-left"
            onClick={toggleProfile}
          >
            Привет, {userName}!
          </button>
        ) : (
          <Link
            to="/login"
            className="py-2 px-3 rounded-2xl w-full text-center block transition-all duration-300"
            onClick={() => setActiveSection('Вход')}
          >
            Авторизоваться
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;