import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';

import { useAuth } from '@/shared/context/AuthContext';
import { useAppContext } from '@/app/AppContext';
import { supabase } from '@/shared/utils/supabaseClient';

const EFFECTIVE_ROLES = ['authenticated', 'viewer', 'cto', 'cmpown'] as const;

export const BottomBar: React.FC = () => {
  // ХУКИ — ВСЕГДА ВЫЗЫВАЕМ БЕЗ УСЛОВИЙ
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const { user, refresh } = useAuth();
  const { settings, toggleDarkMode } = useAppContext();

  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  // Побочные эффекты — хук вызывается всегда, внутри — условия
  useEffect(() => { setOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (dropdownRef.current?.contains(t)) return;
      if (buttonRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const variantsPanel = useMemo(
    () => ({
      hidden: { y: prefersReducedMotion ? 0 : 8, opacity: 0, scale: prefersReducedMotion ? 1 : 0.98 },
      show:   { y: 0, opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 380, damping: 28 } },
      exit:   { y: prefersReducedMotion ? 0 : 8, opacity: 0, scale: prefersReducedMotion ? 1 : 0.98, transition: { duration: 0.15 } },
    }),
    [prefersReducedMotion]
  );

  const variantsBar = useMemo(
    () => ({
      hidden: { opacity: 0, y: 8 },
      show:   { opacity: 1, y: 0, transition: { duration: 0.2 } },
      exit:   { opacity: 0, y: 8, transition: { duration: 0.15 } },
    }),
    []
  );

  const changeEffectiveRole = useCallback(async (role: string) => {
    if (isLoading || !user) return;
    setIsLoading(true);
    setOpen(false);
    try {
      const { error } = await supabase.from('profiles')
        .update({ effective_role: role })
        .eq('id', user.id);
      if (error) throw error;
      await refresh();
    } catch (err) {
      console.error('Failed to change role', err);
      // TODO: toast
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, user, refresh]);

  const handleThemeClick = useCallback(() => {
    (window as any).showThemeSpinner?.();
    toggleDarkMode();
  }, [toggleDarkMode]);

  // ГАРДЫ — ПОСЛЕ ХУКОВ
  const isAuthorized = !!user && (user.effectiveRole === 'cto' || user.effectiveRole === 'admin');
  if (!isAuthorized) return null;

  // SSR-гард: портал только в браузере
  if (typeof document === 'undefined') return null;

  return createPortal(
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none">
      {isHidden ? (
        <button
          onClick={() => setIsHidden(false)}
          className="pointer-events-auto p-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-lg border border-black/5 dark:border-white/10"
          title="Show bar"
          aria-label="Show bar"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        </button>
      ) : (
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key="bottombar"
            variants={variantsBar}
            initial="hidden"
            animate="show"
            exit="exit"
            className="relative pointer-events-auto max-w-md w-full"
          >
            <AnimatePresence initial={false}>
              {isLoading && (
                <motion.div
                  key="overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex items-center justify-center rounded-2xl z-10
                             bg-white/85 dark:bg-gray-900/70 backdrop-blur-sm"
                  aria-live="polite"
                  aria-busy="true"
                >
                  <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
                </motion.div>
              )}
            </AnimatePresence>

            <div
              className={`flex items-center space-x-4 px-5 py-2.5 rounded-2xl shadow-xl
                          bg-white/70 dark:bg-gray-800/70 backdrop-blur-md
                          border border-gray-200/50 dark:border-gray-700/50
                          ${isLoading ? 'opacity-60' : ''}`}
              role="toolbar"
              aria-label="Quick actions"
            >
              <button
                onClick={() => setIsHidden(true)}
                className="p-2 rounded-full hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition"
                title="Hide bar"
                aria-label="Hide bar"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div className="flex items-center space-x-3 text-sm" aria-label="Error counters">
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-1.5" aria-hidden="true" />0
                </span>
                <span className="flex items-center">
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 mr-1.5" aria-hidden="true" />0
                </span>
              </div>

              <button
                onClick={handleThemeClick}
                className="p-2 rounded-full hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition"
                title="Toggle theme"
                aria-label="Toggle theme"
              >
                {settings.darkMode ? (
                  <SunIcon className="w-5 h-5 text-yellow-400" />
                ) : (
                  <MoonIcon className="w-5 h-5 text-gray-600" />
                )}
              </button>

              <div className="relative">
                <button
                  ref={buttonRef}
                  onClick={() => setOpen(v => !v)}
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-lg
                             bg-indigo-100/60 dark:bg-indigo-900/40
                             text-indigo-700 dark:text-indigo-300
                             focus:outline-none focus:ring-2 focus:ring-indigo-400/60"
                  aria-haspopup="menu"
                  aria-expanded={open}
                  aria-controls="role-menu"
                >
                  <span>{user.role}</span>
                  <motion.svg
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.15 }}
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </motion.svg>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      ref={dropdownRef}
                      key="role-menu"
                      id="role-menu"
                      role="menu"
                      aria-label="Role switcher"
                      variants={variantsPanel}
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      className="absolute bottom-full mb-2 right-0 w-40 origin-bottom-right
                                 rounded-xl shadow-2xl z-20
                                 bg-white dark:bg-gray-800
                                 border border-gray-200 dark:border-gray-700 overflow-hidden"
                    >
                      <div className="px-3.5 py-2 font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30">
                        {user.role}
                      </div>
                      <div className="py-1">
                        {EFFECTIVE_ROLES.filter(r => r !== user.role).map(r => (
                          <button
                            key={r}
                            onClick={() => changeEffectiveRole(r)}
                            className="w-full text-left px-3.5 py-2 text-sm
                                       hover:bg-gray-100 dark:hover:bg-gray-700
                                       focus:outline-none focus:bg-gray-100 dark:focus:bg-gray-700
                                       disabled:opacity-50 disabled:cursor-not-allowed"
                            role="menuitem"
                            disabled={isLoading}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>,
    document.body
  );
};
