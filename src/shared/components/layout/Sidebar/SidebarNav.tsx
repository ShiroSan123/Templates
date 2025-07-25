// src/components/Sidebar/SidebarNav.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Page } from '@/data/pages';
import { PageItem } from './PageItem';

interface Props {
  pages: Page[];
  setActiveSection: (name: string) => void;
  searchQuery: string;
  onLinkClick?: () => void;
  isSearchResult: boolean;
  iconMap: Record<string, React.ElementType>;
  darkMode?: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

export const SidebarNav: React.FC<Props> = ({
  pages,
  setActiveSection,
  searchQuery,
  onLinkClick,
  isSearchResult,
  iconMap,
  darkMode,
}) => (
  <motion.ul
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="space-y-1 list-none"
  >
    <AnimatePresence mode="popLayout">
      {pages.map((page, i) => (
        <PageItem
          key={`root-${i}-${page.name}`}
          page={page}
          setActiveSection={setActiveSection}
          searchQuery={searchQuery}
          onLinkClick={onLinkClick}
          isSearchResult={isSearchResult}
          iconMap={iconMap}
          darkMode={darkMode}
        />
      ))}
    </AnimatePresence>
  </motion.ul>
);