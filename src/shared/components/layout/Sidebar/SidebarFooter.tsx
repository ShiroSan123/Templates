// src/components/Sidebar/SidebarFooter.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BellIcon } from '@heroicons/react/24/outline';
import type { AppUser } from '@/shared/types';
import { sidebarTheme } from './Sidebar.theme';

interface Props {
  user?: AppUser | null;
  setActiveSection: (name: string) => void;
  showNotifications: boolean;
  toggleNotifications: () => void;
}

export const SidebarFooter: React.FC<Props> = ({
  user,
  setActiveSection,
  showNotifications,
  toggleNotifications,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className={`
      p-5 border-t transition-all duration-300 ease-in-out
      ${sidebarTheme.base.border}
    `}
  >
    <div className="flex items-center justify-between">
      {user ? (
        <>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleNotifications}
            className={`
              p-2 rounded-full relative transition-colors
              ${sidebarTheme.base.text} ${sidebarTheme.base.hoverBg} ${sidebarTheme.base.accentHover}
              ${sidebarTheme.base.ring}
            `}
          >
            <BellIcon className="h-5 w-5" />
            <span
              className={`absolute top-1 right-1 w-2 h-2 rounded-full ${sidebarTheme.notificationBadge}`}
            />
          </motion.button>

          <Link
            to="/profile"
            className={`
              flex-1 ml-3 py-2 px-3 rounded-xl text-left transition-colors
              ${sidebarTheme.base.text} ${sidebarTheme.base.hoverBg}
            `}
            onClick={() => setActiveSection('Профиль')}
          >
            <p className="font-medium truncate">Привет, {user.name}!</p>
            <p className="text-xs opacity-70">Ваш профиль</p>
          </Link>
        </>
      ) : (
        <Link
          to="/login"
          className={`
            w-full py-2 px-4 rounded-xl text-center transition-colors
            bg-[var(--color-sidebar-accent)] hover:bg-[var(--color-sidebar-accent-hover)]
            text-white font-medium
          `}
          onClick={() => setActiveSection('Вход')}
        >
          Авторизоваться
        </Link>
      )}
    </div>
  </motion.div>
);