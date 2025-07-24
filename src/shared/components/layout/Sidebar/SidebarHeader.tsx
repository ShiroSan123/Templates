// src/components/Sidebar/SidebarHeader.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { sidebarTheme } from './Sidebar.theme';

export const SidebarHeader: React.FC = () => (
  <motion.h1
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`text-2xl font-bold mb-6 ${sidebarTheme.base.accent}`}
  >
    Lory.co
  </motion.h1>
);