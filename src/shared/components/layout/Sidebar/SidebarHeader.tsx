import React from 'react';
import { motion } from 'framer-motion';

interface Props {
  darkMode: boolean;
}

export const SidebarHeader: React.FC<Props> = ({ darkMode }) => (
  <motion.h1
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3 }}
    className={`text-2xl font-bold mb-6 ${darkMode ? 'text-teal-400' : 'text-teal-600'}`}
  >
    Lory.co
  </motion.h1>
);