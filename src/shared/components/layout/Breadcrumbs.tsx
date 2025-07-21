import React from 'react';
import { Link, useLocation, matchPath } from 'react-router-dom';
import { pages } from '../../../data/pages';
import { employers } from '../../../data/companies';
import { useAppContext } from '@/app/AppContext';

interface Breadcrumb {
  name: string;
  path: string;
}

interface BreadcrumbsProps {
  activeSection: string;
  currentPath: string;
  darkMode?: boolean;
}

const findPageByPath = (path: string, pageList: typeof pages): Breadcrumb | undefined => {
  for (const page of pageList) {
    const match = matchPath(page.path, path);
    if (match) {
      // Handle company slug paths
      if (page.path.includes(':companySlug')) {
        const slug = match.params.companySlug;
        const company = employers.find((e) => e.slug === slug);
        if (company) {
          // Handle company projects
          if (page.path.includes('/projects/:projectId')) {
            const projectId = match.params.projectId;
            const project = company.projects.find((p) => p.id.toString() === projectId);
            if (project) {
              return { name: project.name, path };
            }
          }
          // Handle projects page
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

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ 
  activeSection, 
  currentPath,
  darkMode = false
}) => {
  const { settings } = useAppContext();
  const breadcrumbTrail = buildBreadcrumbTrail(currentPath, pages);
  const location = useLocation();

  // Use the darkMode prop or fall back to settings.darkMode
  const currentDarkMode = darkMode ?? settings.darkMode;

  return (
    <div className={`
      p-4 border-b sticky top-0 z-50 backdrop-blur-sm
      ${currentDarkMode 
        ? 'bg-gray-800/70 border-gray-600' 
        : 'bg-[rgba(229,231,235,0.7)] border-[rgba(79,209,197,0.5)]'
      }
    `}>
      <nav aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-2 flex-wrap">
          <li className="inline-flex items-center">
            <Link
              to="/"
              className={`
                transition-colors duration-300 text-sm md:text-base
                ${currentDarkMode 
                  ? 'text-teal-400 hover:text-teal-300' 
                  : 'text-[--neutral-teal] hover:text-[--neutral-coral]'
                }
              `}
            >
              Главная
            </Link>
          </li>
          {breadcrumbTrail.map((crumb, index) => (
            <React.Fragment key={crumb.path}>
              <li>
                <span className={`
                  mx-2
                  ${currentDarkMode ? 'text-gray-400' : 'text-[--neutral-darkgray]'}
                `}>
                  /
                </span>
              </li>
              <li className="inline-flex items-center">
                {index === breadcrumbTrail.length - 1 ? (
                  <span className={`
                    font-medium text-sm md:text-base
                    ${currentDarkMode ? 'text-gray-300' : 'text-[--neutral-darkgray]'}
                  `}>
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    to={crumb.path}
                    className={`
                      transition-colors duration-300 text-sm md:text-base
                      ${currentDarkMode 
                        ? 'text-teal-400 hover:text-teal-300' 
                        : 'text-[--neutral-teal] hover:text-[--neutral-coral]'
                      }
                    `}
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