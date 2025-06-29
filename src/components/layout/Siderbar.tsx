import React from 'react';
import { Link } from 'react-router-dom';
import type { SidebarProps } from '../../types';
import { pages } from '../../data/pages';

const Sidebar: React.FC<SidebarProps> = ({ setActiveSection }) => {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen fixed">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Lory</h1>
        <nav className="mt-8">
          {pages.map((page) => (
            <Link
              key={page.name}
              to={page.path}
              className="block py-2 px-4 rounded hover:bg-gray-700"
              onClick={() => setActiveSection(page.name)}
            >
              {page.name}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;