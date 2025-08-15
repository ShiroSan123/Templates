import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/shared/context/AuthContext';
import { supabase } from '@/shared/utils/supabaseClient';
import { ErrorCounters } from './ErrorCounters';
import { ThemeToggle } from './ThemeToggle';

const ROLES = ['authenticated', 'cto', 'admin', 'viewer'] as const;

export const BottomBar: React.FC = () => {
  const { user, refresh } = useAuth();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const changeRole = async (role: string) => {
		await supabase
			.from('profiles')
			.update({ role })            // <— plain text again
			.eq('id', user.id);
		refresh();                     // re-fetch profile
		setOpen(false);
	};

  return (
    <div className="fixed bottom-0 left-0 right-0 flex justify-center pb-6 z-10">
			<div className="flex items-center space-x-3 px-4 py-2.5 rounded-2xl shadow-xl
											max-w-md w-full
											bg-white/80 dark:bg-gray-800/80 backdrop-blur-md
											border border-gray-200/60 dark:border-gray-700/60">

        {/* Error counters */}
        <ErrorCounters />

        {/* Theme toggle */}
        <ThemeToggle />

        {/* Role switcher */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-xl
                       bg-indigo-100/60 dark:bg-indigo-900/40
                       text-indigo-700 dark:text-indigo-300
                       hover:bg-indigo-200/80 dark:hover:bg-indigo-900/60
                       transition-colors"
          >
            <span className="font-semibold text-sm">{user.role}</span>
            <motion.svg
              animate={{ rotate: open ? 180 : 0 }}
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </motion.svg>
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ y: 8, opacity: 0, scale: 0.95 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                exit={{ y: 8, opacity: 0, scale: 0.95 }}
                className="absolute bottom-full mb-2 right-0
                           w-36 origin-bottom-right rounded-xl shadow-2xl
                           bg-white dark:bg-gray-800
                           border border-gray-200 dark:border-gray-700
                           overflow-hidden"
              >
                {ROLES.map((r) => (
                  <button
                    key={r}
                    onClick={() => changeRole(r)}
                    className="w-full text-left px-3.5 py-2 text-sm
                               hover:bg-gray-100 dark:hover:bg-gray-700
                               transition-colors"
                  >
                    {r}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};