import React from 'react';
import { Link } from 'react-router-dom';
import type { SidebarProps } from '../../types';

const Sidebar: React.FC<SidebarProps> = ({ setActiveSection }) => {
  const menuItems = ['Home', 'Hero', 'Our Projects', 'Top 5'];

  return (
    <div className="w-64 bg-gray-800 text-white h-screen fixed">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Company Name</h1>
        <nav className="mt-8">
          {menuItems.map((item) => (
            <Link
              key={item}
              to={`/${item.toLowerCase().replace(' ', '-')}`}
              className="block py-2 px-4 rounded hover:bg-gray-700"
              onClick={() => setActiveSection(item)}
            >
              {item}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default Sidebar;