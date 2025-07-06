import React from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import { pages } from '../../../data/pages';
import { employers } from '../../../data/companies';

interface Breadcrumb {
  name: string;
  path: string;
}

const findPageByPath = (path: string, pageList: typeof pages): Breadcrumb | undefined => {
  for (const page of pageList) {
    const match = matchPath(page.path, path);
    if (match) {
      // Если путь содержит :companySlug
      if (page.path.includes(':companySlug')) {
        const slug = match.params.companySlug;
        const company = employers.find((e) => e.slug === slug);
        if (company) {
          // Проверка на проекты компании
          if (page.path.includes('/projects/:projectId')) {
            const projectId = match.params.projectId;
            const project = company.projects.find((p) => p.id.toString() === projectId);
            if (project) {
              return { name: project.name, path };
            }
          }
          // Проверка на страницу проектов
          if (page.path.endsWith('/projects')) {
            return { name: 'Проекты', path };
          }
          return { name: company.name, path };
        }
      }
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

interface BreadcrumbsProps {
  activeSection: string;
  currentPath: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ activeSection, currentPath }) => {
  const breadcrumbTrail = buildBreadcrumbTrail(currentPath, pages);
  const location = useLocation();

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
