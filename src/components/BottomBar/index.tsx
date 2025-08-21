import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useReducedMotion, MotionConfig } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';

import { useAuth } from '@/shared/context/AuthContext';
import { useAppContext } from '@/app/AppContext';
import { supabase } from '@/shared/utils/supabaseClient';

const EFFECTIVE_ROLES = ['authenticated', 'viewer', 'cto', 'cmpown'] as const;

export const BottomBar: React.FC = () => {
  // ----- ХУКИ (всегда вызываются) -----
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const { user, refresh } = useAuth();
  const { settings, toggleDarkMode } = useAppContext();

  const [open, setOpen] = useState(false);          // дропдаун ролей
  const [isLoading, setIsLoading] = useState(false); // смена роли / иные операции
  const [isHidden, setIsHidden] = useState(false);   // состояние: бар скрыт → показываем кнопку

  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);

  // Закрывать дропдаун при смене маршрута
  useEffect(() => { setOpen(false); }, [location.pathname]);

  // Клик вне — закрыть дропдаун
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

  // Esc — закрыть дропдаун
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // ----- Варианты анимации -----
  const btnVariants = useMemo(() => ({
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 8, scale: prefersReducedMotion ? 1 : 0.95, filter: prefersReducedMotion ? 'blur(0px)' : 'blur(2px)' },
    show:   { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.16 } },
    exit:   { opacity: 0, y: prefersReducedMotion ? 0 : 6, scale: prefersReducedMotion ? 1 : 0.92, filter: prefersReducedMotion ? 'blur(0px)' : 'blur(3px)', transition: { duration: 0.12 } },
  }), [prefersReducedMotion]);

  const barVariants = useMemo(() => ({
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 16, filter: prefersReducedMotion ? 'blur(0px)' : 'blur(4px)' },
    show:   { opacity: 1, y: 0,  filter: 'blur(0px)', transition: { duration: 0.22 } },
    exit:   { opacity: 0, y: prefersReducedMotion ? 0 : 14, filter: prefersReducedMotion ? 'blur(0px)' : 'blur(3px)', transition: { duration: 0.16 } },
  }), [prefersReducedMotion]);

  const panelVariants = useMemo(() => ({
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 8, scale: prefersReducedMotion ? 1 : 0.98, rotateX: prefersReducedMotion ? 0 : -6, transformOrigin: '90% 100%' },
    show:   { opacity: 1, y: 0,  scale: 1, rotateX: 0, transition: { type: 'spring', stiffness: 380, damping: 28 } },
    exit:   { opacity: 0, y: prefersReducedMotion ? 0 : 8, scale: prefersReducedMotion ? 1 : 0.98, rotateX: prefersReducedMotion ? 0 : -6, transition: { duration: 0.12 } },
  }), [prefersReducedMotion]);

  // ----- Действия -----
  const changeEffectiveRole = useCallback(async (role: string) => {
    if (isLoading || !user) return;
    setIsLoading(true);
    setOpen(false);
    try {
      const { error } = await supabase.from('profiles').update({ effective_role: role }).eq('id', user.id);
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

  // ----- Гварды после хуков -----
  const isAuthorized = !!user && (user.effectiveRole === 'cto' || user.effectiveRole === 'admin');
  if (!isAuthorized || typeof document === 'undefined') return null;

  // ----- Рендер через портал -----
  return createPortal(
    <MotionConfig reducedMotion={prefersReducedMotion ? 'always' : 'never'}>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none">
        <div className="relative min-w-[48px] min-h-[48px]">
          {/* ЕДИНЫЙ переключатель состояний. mode="wait": сначала exit, потом enter → нет «разрыва». */}
          <AnimatePresence initial={false} mode="wait">
            {isHidden ? (
              // --- СВЁРНУТО: только кнопка «показать» ---
              <motion.button
                key="show-btn"
                variants={btnVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                onClick={() => setIsHidden(false)} // кнопка сначала уйдёт, затем появится бар
                className="absolute inset-0 mx-auto pointer-events-auto p-2 rounded-full
                           bg-white/85 dark:bg-gray-800/85 shadow-xl border border-black/5 dark:border-white/10
                           w-[48px] h-[48px] flex items-center justify-center backdrop-blur-md"
                title="Show bar"
                aria-label="Show bar"
                whileTap={prefersReducedMotion ? {} : { scale: 0.96 }}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </motion.button>
            ) : (
              // --- РАЗВЁРНУТО: только бар ---
              <motion.div
                key="bar"
                variants={barVariants}
                initial="hidden"
                animate="show"
                exit="exit"
                className="pointer-events-auto relative"
                style={{ willChange: 'transform, opacity, filter' }}
              >
                {/* Спиннер-оверлей */}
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

                {/* Сам бар */}
                <div
                  className={`flex items-center gap-4 px-5 py-2.5 rounded-2xl shadow-xl
                              bg-white/70 dark:bg-gray-800/70 backdrop-blur-md
                              border border-gray-200/50 dark:border-gray-700/50
                              ${isLoading ? 'opacity-60' : ''}`}
                  role="toolbar"
                  aria-label="Quick actions"
                >
                  {/* Свернуть бар */}
                  <button
                    onClick={() => setIsHidden(true)} // бар уходит, затем появится кнопка
                    className="p-2 rounded-full hover:bg-gray-200/80 dark:hover:bg-gray-700/80 transition"
                    title="Hide bar"
                    aria-label="Hide bar"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {/* Счётчики (примерные) */}
                  <div className="flex items-center gap-3 text-sm" aria-label="Error counters">
                    <span className="flex items-center">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500 mr-1.5" aria-hidden="true" />0
                    </span>
                    <span className="flex items-center">
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 mr-1.5" aria-hidden="true" />0
                    </span>
                  </div>

                  {/* Переключение темы */}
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

                  {/* Переключатель роли */}
                  <div className="relative">
                    <button
                      ref={buttonRef}
                      onClick={() => setOpen(v => !v)}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg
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
                        transition={{ duration: 0.16 }}
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </button>

                    {/* Дропдаун ролей (открывается поверх, исчезает чисто) */}
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          ref={dropdownRef}
                          key="role-menu"
                          id="role-menu"
                          role="menu"
                          aria-label="Role switcher"
                          variants={panelVariants}
                          initial="hidden"
                          animate="show"
                          exit="exit"
                          className="absolute bottom-full mb-2 right-0 w-44 origin-bottom-right
                                     rounded-xl shadow-2xl z-20
                                     bg-white dark:bg-gray-800
                                     border border-gray-200 dark:border-gray-700 overflow-hidden
                                     [perspective:800px]"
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
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>,
    document.body
  );
};
