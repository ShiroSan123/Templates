import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BellIcon } from '@heroicons/react/24/outline';
import type { AppUser } from '@/shared/types';

interface Props {
  darkMode: boolean;
  user?: AppUser | null;
  setActiveSection: (name: string) => void;
  showNotifications: boolean;
  toggleNotifications: () => void;
}

export const SidebarFooter: React.FC<Props> = ({
  darkMode,
  user,
  setActiveSection,
  showNotifications,
  toggleNotifications,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.2 }}
    className={`p-5 border-t transition-all duration-300 ease-in-out
      ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
  >
    <div className="flex items-center justify-between">
      {user ? (
        <>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleNotifications}
            className={`p-2 rounded-full relative transition-colors
              ${darkMode ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white' : 'hover:bg-gray-100 text-gray-600 hover:text-teal-600'}`}
          >
            <BellIcon className="h-5 w-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </motion.button>

          <Link
            to="/profile"
            className={`flex-1 ml-3 py-2 px-3 rounded-xl text-left transition-colors
              ${darkMode ? 'hover:bg-gray-700/50 text-gray-300' : 'hover:bg-gray-100 text-gray-700'}`}
            onClick={() => setActiveSection('Профиль')}
          >
            <p className="font-medium truncate">Привет, {user.name}!</p>
            <p className="text-xs opacity-70">Ваш профиль</p>
          </Link>
        </>
      ) : (
        <Link
          to="/login"
          className={`w-full py-2 px-4 rounded-xl text-center transition-colors
            ${darkMode ? 'bg-teal-600 hover:bg-teal-700 text-white' : 'bg-teal-500 hover:bg-teal-600 text-white'} font-medium`}
          onClick={() => setActiveSection('Вход')}
        >
          Авторизоваться
        </Link>
      )}
    </div>
  </motion.div>
);