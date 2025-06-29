import React from 'react';
import Sidebar from './Siderbar';
import Breadcrumbs from './Breadcrumbs';
import type { MainLayoutProps } from '../../types';

const MainLayout: React.FC<MainLayoutProps> = ({ activeSection, setActiveSection, children }) => {
  return (
    <div className="flex">
      <Sidebar setActiveSection={setActiveSection} />
      <div className="ml-64 flex-1">
        <Breadcrumbs activeSection={activeSection} />
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
};

export default MainLayout;