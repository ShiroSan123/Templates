import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import type { SidebarProps } from '../../types';
import { pages } from '../../data/pages';

const Sidebar: React.FC<SidebarProps> = ({ setActiveSection, toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const isAuthenticated = !!authContext?.user;
  const userName = authContext?.user?.name || '';
  const [openSubMenus, setOpenSubMenus] = useState<{ [key: string]: boolean }>({});

  const toggleSubMenu = (pageName: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [pageName]: !prev[pageName],
    }));
  };

  return (
    <div className="w-64 bg-[--neutral-lightgray] text-[--neutral-darkgray] h-screen fixed shadow-lg border-r border-gray-300 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-orbitron text-[--neutral-teal] subtle-glow">Lory Community</h1>
        <nav className="mt-10 flex flex-col gap-2">
          {pages
            .filter((page) => page.showInSidebar !== false)
            .map((page) => (
              <div key={page.name}>
                <div className="flex items-center justify-between">
                  <Link
                    to={page.path}
                    className="block py-3 px-4 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-3xl subtle-glow transition-colors duration-300 flex-1"
                    onClick={() => setActiveSection(page.name)}
                  >
                    {page.name}
                  </Link>
                  {page.subPages && page.subPages.length > 0 && (
                    <button
                      className="px-4 py-3 text-[--neutral-darkgray] hover:text-[--neutral-teal] transition-colors duration-300"
                      onClick={() => toggleSubMenu(page.name)}
                    >
                      {openSubMenus[page.name] ? '▲' : '▼'}
                    </button>
                  )}
                </div>
                {page.subPages && openSubMenus[page.name] && (
                  <div className="ml-4 mt-1 flex flex-col gap-2 animate-slide-down">
                    {page.subPages
                      .filter((subPage) => subPage.showInSidebar !== false)
                      .map((subPage) => (
                        <Link
                          key={subPage.name}
                          to={subPage.path}
                          className="block py-2 px-4 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-3xl subtle-glow transition-colors duration-300 text-sm"
                          onClick={() => setActiveSection(subPage.name)}
                        >
                          {subPage.name}
                        </Link>
                      ))}
                  </div>
                )}
              </div>
            ))}
        </nav>
      </div>
      <div className="mt-auto p-6">
        {isAuthenticated ? (
          <button
            className="text-[--neutral-darkgray] font-semibold font-inter hover:text-[--neutral-teal] subtle-glow transition-colors duration-300 w-full text-left"
            onClick={toggleProfile}
          >
            Привет, {userName}!
          </button>
        ) : (
          <Link
            to="/login"
            className="py-3 px-4 subtle-glow rounded-3xl w-full text-center block transition-all duration-300"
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