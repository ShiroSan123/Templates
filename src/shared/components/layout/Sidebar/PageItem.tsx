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
  onLinkClick?: () => void;
  isSearchResult?: boolean;
  iconMap: Record<string, React.ElementType>;
  darkMode?: boolean;
}

export const PageItem: React.FC<PageItemProps> = React.memo(
  ({
    page,
    setActiveSection,
    depth = 0,
    searchQuery = '',
    onLinkClick,
    isSearchResult = false,
    iconMap,
    darkMode = false,
  }) => {
    const { openMenus, dispatch } = useSidebarMenu();
    const isOpen = openMenus[page.path] ?? false;

    const toggleSubMenu = useCallback(() => {
      dispatch({ type: 'TOGGLE', path: page.path });
      window.dataLayer?.push({
        event: 'toggle_submenu',
        page: page.name,
        action: isOpen ? 'collapse' : 'expand',
      });
    }, [dispatch, page.path, page.name, isOpen]);

    const handleLinkClick = useCallback(() => {
      setActiveSection(page.name);
      onLinkClick?.();
      window.dataLayer?.push({
        event: 'navigate',
        page: page.name,
        path: page.path,
        depth,
        searchQuery: searchQuery || undefined,
      });
    }, [page.name, page.path, depth, searchQuery, setActiveSection, onLinkClick]);

    const hasSubPages = page.subPages && page.subPages.length > 0;
    const shouldShowSubMenu = hasSubPages && (isOpen || !!searchQuery);

    const Icon = iconMap[page.name] || (() => null);

    return (
      <motion.li variants={itemVariants} className="group list-none">
        <div className="flex items-center justify-between rounded-xl transition-colors hover:bg-[var(--color-sidebar-hover-bg)]">
          <Link
            to={page.path}
            className={`
              flex items-center w-full py-2 px-3 rounded-xl focus:outline-none
              text-[var(--color-sidebar-text)]
              hover:text-[var(--color-sidebar-accent-hover)]
              focus-visible:ring-2 focus-visible:ring-[var(--color-sidebar-ring)]
              ${depth > 0 ? 'text-sm ml-4' : ''}
            `}
            onClick={handleLinkClick}
          >
            <Icon className="w-5 h-5 mr-2 shrink-0" />
            {searchQuery
              ? highlightMatch(page.name, searchQuery, darkMode)
              : page.name}
          </Link>

          {hasSubPages && (
            <button
              aria-expanded={isOpen}
              aria-controls={`submenu-${page.path}`}
              className="p-2 rounded-full text-[var(--color-sidebar-text-subtle)] hover:text-[var(--color-sidebar-accent-hover)] transition-colors"
              onClick={toggleSubMenu}
              aria-label={isOpen ? `Свернуть ${page.name}` : `Развернуть ${page.name}`}
            >
              {isOpen ? <ChevronUpIcon className="h-4 w-4" /> : <ChevronDownIcon className="h-4 w-4" />}
            </button>
          )}
        </div>

        {hasSubPages && (
          <div
            className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
              shouldShowSubMenu ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div className="overflow-hidden">
              <ul className="ml-4 pl-2 border-l border-[var(--color-sidebar-border)]">
                {page.subPages?.map((subPage) => (
                  <PageItem
                    key={`${page.name}-${subPage.name}`}
                    page={subPage}
                    setActiveSection={setActiveSection}
                    depth={depth + 1}
                    searchQuery={searchQuery}
                    onLinkClick={onLinkClick}
                    isSearchResult={isSearchResult}
                    iconMap={iconMap}
                    darkMode={darkMode}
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