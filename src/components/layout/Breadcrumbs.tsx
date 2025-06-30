import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { BreadcrumbsProps } from '../../types';
import { pages } from '../../data/pages';

// Функция для поиска страницы по пути
const findPageByPath = (path: string, pageList: typeof pages): typeof pages[0] | undefined => {
  for (const page of pageList) {
    if (page.path === path) return page;
    if (page.subPages) {
      const found = findPageByPath(path, page.subPages);
      if (found) return found;
    }
  }
  return undefined;
};

// Функция для построения цепочки хлебных крошек
const buildBreadcrumbTrail = (path: string, pageList: typeof pages): { name: string; path: string }[] => {
  const trail: { name: string; path: string }[] = [];
  const segments = path.split('/').filter((segment) => segment);

  let currentPath = '';
  for (const segment of segments) {
    currentPath += `/${segment}`;
    const page = findPageByPath(currentPath, pageList);
    if (page) {
      trail.push({ name: page.name, path: page.path });
    }
  }
  return trail;
};

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ activeSection, currentPath }) => {
  const location = useLocation();
  const breadcrumbTrail = buildBreadcrumbTrail(currentPath || location.pathname, pages);

  return (
    <div className="bg-[rgba(229,231,235,0.7)] p-4 border-b border-[rgba(79,209,197,0.5)] sticky top-0 z-10 backdrop-blur-sm">
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-2 flex-wrap">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className="text-[--neutral-teal] hover:text-[--neutral-coral] transition-colors duration-300 text-sm md:text-base"
              onClick={() => activeSection !== 'Главная' && window.dispatchEvent(new Event('updateActiveSection'))}
            >
              Главная
            </Link>
          </li>
          {breadcrumbTrail.length > 0 && breadcrumbTrail[0].path !== '/' && (
            <>
              <li>
                <span className="text-[--neutral-darkgray] mx-2">/</span>
              </li>
              {breadcrumbTrail.map((crumb, index) => (
                <li key={crumb.path} className="inline-flex items-center">
                  {index === breadcrumbTrail.length - 1 ? (
                    <span className="text-[--neutral-darkgray] font-medium text-sm md:text-base">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link
                        to={crumb.path}
                        className="text-[--neutral-teal] hover:text-[--neutral-coral] transition-colors duration-300 text-sm md:text-base"
                      >
                        {crumb.name}
                      </Link>
                      <span className="text-[--neutral-darkgray] mx-2">/</span>
                    </>
                  )}
                </li>
              ))}
            </>
          )}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumbs;