// src/components/Sidebar/PageItem.tsx
import React, { useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { highlightMatch } from '@/shared/utils/search';
import type { Page } from '@/data/pages';
import { useSidebarMenu } from '@/shared/context/SidebarMenuContext';

declare global {
  interface Window {
    dataLayer: any[];
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.25 } },
};

export interface PageItemProps {
  page: Page;
  setActiveSection: (section: string) => void;
  depth?: number;
  searchQuery?: string;
  darkMode?: boolean;
  onLinkClick?: () => void;
  isSearchResult?: boolean;
}

export const PageItem: React.FC<PageItemProps> = React.memo(
  ({
    page,
    setActiveSection,
    depth = 0,
    searchQuery = '',
    darkMode = false,
    onLinkClick,
    isSearchResult = false,
  }) => {
    const { openMenus, dispatch } = useSidebarMenu();
    const isOpen = openMenus[page.path] ?? false;

    const toggleSubMenu = useCallback(() => {
      dispatch({ type: 'TOGGLE', path: page.path });
      
      // Отправляем событие в аналитику при разворачивании/сворачивании подменю
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'toggle_submenu',
          page: page.name,
          action: isOpen ? 'collapse' : 'expand',
        });
      }
    }, [dispatch, page.path, page.name, isOpen]);

    const handleLinkClick = useCallback(() => {
      setActiveSection(page.name);
      onLinkClick?.();
      
      // Отправляем событие навигации в аналитику
      if (window.dataLayer) {
        window.dataLayer.push({
          event: 'navigate',
          page: page.name,
          path: page.path,
          depth: depth,
          searchQuery: searchQuery || undefined,
        });
      }
    }, [page.name, page.path, depth, searchQuery, setActiveSection, onLinkClick]);

    const hasSubPages = page.subPages && page.subPages.length > 0;
    const shouldShowSubMenu = hasSubPages && (isOpen || !!searchQuery);

    return (
      <motion.li variants={itemVariants} className="group list-none">
        <div
          className={`flex items-center justify-between rounded-xl transition-colors
            ${darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-100'}`}
        >
          <Link
            to={page.pathSidebar || page.path}
            className={`flex-1 py-2 px-3 rounded-xl focus:outline-none focus-visible:ring-2
              ${darkMode
                ? 'text-gray-300 hover:text-white focus-visible:ring-teal-400'
                : 'text-gray-700 hover:text-teal-600 focus-visible:ring-teal-500'
              } ${depth > 0 ? 'text-sm ml-4' : ''}`}
            onClick={handleLinkClick}
          >
            {searchQuery
              ? highlightMatch(page.name, searchQuery, darkMode)
              : page.name}
          </Link>

          {hasSubPages && (
            <button
              aria-expanded={isOpen}
              aria-controls={`submenu-${page.path}`}
              className={`p-2 rounded-full focus:outline-none focus-visible:ring-2 transition-colors
                ${darkMode
                  ? 'hover:bg-gray-700/30 text-gray-400 hover:text-white focus-visible:ring-teal-400'
                  : 'hover:bg-gray-200 text-gray-500 hover:text-teal-600 focus-visible:ring-teal-500'
                }`}
              onClick={toggleSubMenu}
              aria-label={isOpen ? `Свернуть ${page.name}` : `Развернуть ${page.name}`}
            >
              {isOpen ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : (
                <ChevronDownIcon className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {/* ПЛАВНОЕ разворачивание через grid-template-rows */}
        {hasSubPages && (
          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out
              ${shouldShowSubMenu ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
          >
            <div className="overflow-hidden">
              <ul className={`ml-4 pl-2 border-l
                ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                {page.subPages?.map((subPage) => (
                  <PageItem
                    key={`${page.name}-${subPage.name}`}
                    page={subPage}
                    setActiveSection={setActiveSection}
                    depth={depth + 1}
                    searchQuery={searchQuery}
                    darkMode={darkMode}
                    onLinkClick={onLinkClick}
                    isSearchResult={isSearchResult}
                  />
                ))}
              </ul>
            </div>
          </div>
        )}
      </motion.li>
    );
  }
);

PageItem.displayName = 'PageItem';