// src/components/Sidebar/SidebarNav.tsx
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Page } from '@/data/pages';
import { PageItem } from './PageItem';

interface Props {
  pages: Page[];
  setActiveSection: (name: string) => void;
  searchQuery: string;
  darkMode: boolean;
  onLinkClick?: () => void;
  isSearchResult: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

export const SidebarNav: React.FC<Props> = ({
  pages,
  setActiveSection,
  searchQuery,
  darkMode,
  onLinkClick,
  isSearchResult,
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
          darkMode={darkMode}
          onLinkClick={onLinkClick}
          isSearchResult={isSearchResult}
        />
      ))}
    </AnimatePresence>
  </motion.ul>
);