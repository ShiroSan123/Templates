import React from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import { pages } from '../../data/pages';

interface Breadcrumb {
  name: string;
  path: string;
}

const findPageByPath = (path: string, pageList: typeof pages): Breadcrumb | undefined => {
  for (const page of pageList) {
    if (matchPath({ path: page.path, end: true }, path)) {
      return { name: page.name, path };
    }
    if (page.subPages) {
      const found = findPageByPath(path, page.subPages);
      if (found) return found;
    }
  }
  return undefined;
};

const buildBreadcrumbTrail = (path: string, pageList: typeof pages): Breadcrumb[] => {
  const trail: Breadcrumb[] = [];
  const segments = path.split('/').filter(Boolean);

  let currentPath = '';
  for (const segment of segments) {
    currentPath += `/${segment}`;
    const page = findPageByPath(currentPath, pageList);
    if (page) {
      trail.push({ name: page.name, path: currentPath });
    }
  }
  return trail;
};

const Breadcrumbs: React.FC = () => {
  const location = useLocation();
  const breadcrumbTrail = buildBreadcrumbTrail(location.pathname, pages);

  return (
    <div className="bg-[rgba(229,231,235,0.7)] p-4 border-b border-[rgba(79,209,197,0.5)] sticky top-0 z-10 backdrop-blur-sm">
      <nav aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-2 flex-wrap">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className="text-[--neutral-teal] hover:text-[--neutral-coral] transition-colors duration-300 text-sm md:text-base"
            >
              Главная
            </Link>
          </li>
          {breadcrumbTrail.map((crumb, index) => (
            <React.Fragment key={crumb.path}>
              <li><span className="text-[--neutral-darkgray] mx-2">/</span></li>
              <li className="inline-flex items-center">
                {index === breadcrumbTrail.length - 1 ? (
                  <span className="text-[--neutral-darkgray] font-medium text-sm md:text-base">
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    to={crumb.path}
                    className="text-[--neutral-teal] hover:text-[--neutral-coral] transition-colors duration-300 text-sm md:text-base"
                  >
                    {crumb.name}
                  </Link>
                )}
              </li>
            </React.Fragment>
          ))}
        </ol>
      </nav>
    </div>
  );
};

export default Breadcrumbs;
