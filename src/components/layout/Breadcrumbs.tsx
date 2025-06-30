import React from 'react';
import { Link } from 'react-router-dom';
import type { BreadcrumbsProps } from '../../types';

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ activeSection }) => {
  return (
    <div className="bg-[rgba(229,231,235,0.7)] p-4 border-b border-[rgba(79,209,197,0.5)] sticky top-0 z-10 backdrop-blur-md">
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-2">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className="text-[--neutral-teal] hover:text-[--neutral-coral] transition-colors duration-300"
            >
              Главная
            </Link>
          </li>
          {activeSection !== 'Главная' && (
            <>
              <li>
                <span className="text-[--neutral-darkgray] mx-2">/</span>
              </li>
              <li className="text-[--neutral-darkgray] font-medium">{activeSection}</li>
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumbs;