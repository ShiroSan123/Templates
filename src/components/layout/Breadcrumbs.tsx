import React from 'react';
import { Link } from 'react-router-dom';
import type { BreadcrumbsProps } from '../../types';

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ activeSection }) => {
  return (
    <div className="bg-gray-100 p-4 border-b border-gray-300 sticky top-0 z-10">
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1">
          <li className="inline-flex items-center">
            <Link to="/" className="text-blue-600 hover:underline">
              Home
            </Link>
          </li>
          {activeSection !== 'Home' && (
            <>
              <li>
                <span className="text-gray-500 mx-1">/</span>
              </li>
              <li className="text-gray-700">{activeSection}</li>
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumbs;