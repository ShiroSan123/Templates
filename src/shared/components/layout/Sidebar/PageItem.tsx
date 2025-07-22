// src/components/Sidebar/PageItem.tsx
import React, { useCallback, useEffect, memo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon } from '@heroicons/react/24/outline';
import { highlightMatch } from '@/shared/utils/search';
import type { Page } from '@/data/pages';
import { useSidebarMenu } from '@/shared/context/SidebarMenuContext';

const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -10 },
};

const searchTransition = 'transition-all duration-300 ease-in-out';

export interface PageItemProps {
  page: Page;
  setActiveSection: (section: string) => void;
  depth?: number;
  searchQuery?: string;
  darkMode?: boolean;
  onLinkClick?: () => void;
  isSearchResult?: boolean;
}

export const PageItem: React.FC<PageItemProps> = memo(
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
    }, [dispatch, page.path]);

    const handleLinkClick = useCallback(() => {
      setActiveSection(page.name);
      onLinkClick?.();
    }, [page.name, setActiveSection, onLinkClick]);

    useEffect(() => {
      if (isSearchResult && page.subPages?.length) {
        dispatch({ type: 'OPEN', path: page.path });
      }
    }, [isSearchResult, page.subPages, page.path, dispatch]);

    const hasSubPages = page.subPages && page.subPages.length > 0;
    const shouldShowSubMenu = hasSubPages && (isOpen || searchQuery);

    return (
      <motion.li variants={itemVariants} className="group list-none">
        <div
          className={`flex items-center justify-between rounded-xl ${searchTransition} ${
            darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-100'
          }`}
        >
          <Link
            to={page.pathSidebar || page.path}
            className={`flex-1 py-2 px-3 rounded-xl focus:outline-none focus-visible:ring-2 ${searchTransition} ${
              darkMode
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
              className={`p-2 rounded-full focus:outline-none focus-visible:ring-2 ${searchTransition} ${
                darkMode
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

        {shouldShowSubMenu && (
          <motion.ul
            id={`submenu-${page.path}`}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`ml-4 pl-2 border-l ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            } ${searchTransition}`}
          >
            <AnimatePresence>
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
            </AnimatePresence>
          </motion.ul>
        )}
      </motion.li>
    );
  }
);

PageItem.displayName = 'PageItem';