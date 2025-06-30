import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import type { SidebarProps } from '../../types';
import { pages } from '../../data/pages';

const Sidebar: React.FC<SidebarProps> = ({ setActiveSection, toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const isAuthenticated = !!authContext?.user;
  const userName = authContext?.user?.name || '';

  return (
    <div className="w-64 bg-[--neutral-lightgray] text-[--neutral-darkgray] h-screen fixed shadow-lg border-r border-gray-300 flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold font-orbitron text-[--neutral-teal] subtle-glow">Lory Community</h1>
        <nav className="mt-10 flex flex-col gap-4">
          {pages.map((page) => (
            <Link
              key={page.name}
              to={page.path}
              className="block py-3 px-4 text-[--neutral-darkgray] hover:text-[--neutral-teal] hover:bg-white rounded-3xl subtle-glow transition-colors duration-300"
              onClick={() => setActiveSection(page.name)}
            >
              {page.name}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-6">
        {isAuthenticated ? (
          <button
            className="py-3 px-4 text-[--neutral-darkgray] font-semibold font-inter rounded-3xl hover:text-[--neutral-teal] subtle-glow transition-colors duration-300 w-full text-left"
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