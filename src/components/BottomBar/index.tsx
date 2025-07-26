import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/shared/context/AuthContext';
import { supabase } from '@/shared/utils/supabaseClient';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';
import { useAppContext } from '@/app/AppContext';

const EFFECTIVE_ROLES = ['authenticated', 'viewer', 'cto', 'cmpown']; // allowed in bar

export const BottomBar: React.FC = () => {
  const { user, refresh } = useAuth();
  const [open, setOpen] = useState(false);
	const { settings, toggleDarkMode } = useAppContext();
	const [isLoading, setIsLoading] = useState(false);
	const [isHidden, setIsHidden] = useState(false);

  // hide bar if base role is not cto or admin
  if (!user || !['cto', 'admin'].includes(user.effectiveRole)) return null;

  
  const changeEffectiveRole = async (role: string) => {
    setIsLoading(true);
		setOpen(false);
    await supabase.from('profiles').update({ effective_role: role }).eq('id', user.id);
    await refresh();
    setIsLoading(false);
  };

  const handleThemeClick = () => {
		window.showThemeSpinner?.(); // показать спиннер
		toggleDarkMode();            // мгновенно меняем тему
	};
			
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      {isHidden ? (
				<button
					onClick={() => setIsHidden(false)}
					className="p-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-lg"
					title="Show bar"
				>
					<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
					</svg>
				</button>
			) : (
				<div className="relative max-w-md w-full">
        {/* спиннер поверх всего бара */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center
                         bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm
                         rounded-2xl z-10"
            >
              <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* сам бар */}
        <div
          className={`flex items-center space-x-4 px-5 py-2.5 rounded-2xl shadow-xl
                      bg-white/70 dark:bg-gray-800/70 backdrop-blur-md
                      border border-gray-200/50 dark:border-gray-700/50
                      ${isLoading ? 'opacity-50' : ''}`}
        >
				<button
          onClick={() => setIsHidden(true)}
          className="p-2 rounded-full hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition"
          title="Hide bar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {/* Error counters */}
				<div className="flex items-center space-x-3 text-sm">
					<span className="flex items-center">
						<span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-1.5" />0
					</span>
					<span className="flex items-center">
						<span className="w-2.5 h-2.5 rounded-full bg-yellow-400 mr-1.5" />0
					</span>
				</div>

        {/* Theme toggle */}
				<button
					onClick={handleThemeClick}
					className="p-2 rounded-full hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition"
					title="Toggle theme"
				>
					{settings.darkMode ? (
						<SunIcon className="w-5 h-5 text-yellow-400" />
					) : (
						<MoonIcon className="w-5 h-5 text-gray-600" />
					)}
				</button>

        {/* Role switcher */}
        <div className="relative">
					<button
						onClick={() => setOpen(!open)}
						className="flex items-center space-x-2 px-3 py-1.5 rounded-lg
												bg-indigo-100/60 dark:bg-indigo-900/40
												text-indigo-700 dark:text-indigo-300"
					>
						<span>{user.role}</span>
						<motion.svg animate={{ rotate: open ? 180 : 0 }}
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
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
                {/* highlight current effective role */}
                <div className="px-3.5 py-2 font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30">
									{user.role}
								</div>
								{EFFECTIVE_ROLES.filter(r => r !== user.role).map(r => (
									<button
										key={r}
										onClick={() => changeEffectiveRole(r)}
										className="w-full text-left px-3.5 py-2 text-sm
																hover:bg-gray-100 dark:hover:bg-gray-700"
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
			)}
    </div>
  );
};