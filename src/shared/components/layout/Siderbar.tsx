import React, {
  useContext,
  useState,
  useMemo,
  useCallback,
  memo,
  useEffect,
} from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDownIcon,
  ChevronUpIcon,
  MagnifyingGlassIcon,
  BellIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import { AuthContext } from '../../context/AuthContext';
import { useAppContext } from '@/app/AppContext';
import type { SidebarProps } from '../../types';
import { sidebarPages, Page } from '../../../data/pages';
import NotificationsCenter from './Notification';

/* ---------- animations ---------- */
const itemVariants = {
  hidden: { opacity: 0, y: -10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
  exit: { opacity: 0, y: -10 },
};
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.1 },
  },
};
const searchTransition = 'transition-all duration-300 ease-in-out';

interface PageItemProps {
  page: Page;
  setActiveSection: (section: string) => void;
  depth?: number;
  searchQuery?: string;
  darkMode?: boolean;
  onLinkClick?: () => void;
  isSearchResult?: boolean;
}

const PageItem: React.FC<PageItemProps> = memo(
  ({
    page,
    setActiveSection,
    depth = 0,
    searchQuery = '',
    darkMode = false,
    onLinkClick,
    isSearchResult = false,
  }) => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSubMenu = useCallback(() => setIsOpen((p) => !p), []);

    const highlightMatch = useCallback(
      (text: string, query: string) => {
        if (!query) return text;
        const regex = new RegExp(`(${query})`, 'gi');
        return text.split(regex).map((part, i) =>
          part.toLowerCase() === query.toLowerCase() ? (
            <span
              key={i}
              className={`${
                darkMode
                  ? 'bg-teal-500/30 text-teal-300'
                  : 'bg-teal-100 text-teal-800'
              } px-0.5 rounded`}
            >
              {part}
            </span>
          ) : (
            part
          )
        );
      },
      [darkMode]
    );

    const handleLinkClick = useCallback(() => {
      setActiveSection(page.name);
      onLinkClick?.();
    }, [page.name, setActiveSection, onLinkClick]);

    useEffect(() => {
      if (isSearchResult && page.subPages) setIsOpen(true);
    }, [isSearchResult, page.subPages]);

    const hasSubPages = page.subPages && page.subPages.length > 0;
    const shouldShowSubMenu = hasSubPages && (isOpen || searchQuery);

    return (
      <motion.div variants={itemVariants} className="group">
        <div
          className={`flex items-center justify-between rounded-xl ${searchTransition} ${
            darkMode ? 'hover:bg-gray-700/50' : 'hover:bg-gray-100'
          }`}
        >
          <Link
            to={page.pathSidebar || page.path}
            className={`flex-1 py-2 px-3 ${
              darkMode
                ? 'text-gray-300 hover:text-white'
                : 'text-gray-700 hover:text-teal-600'
            } ${searchTransition} ${depth > 0 ? 'text-sm ml-4' : ''}`}
            onClick={handleLinkClick}
          >
            {searchQuery ? highlightMatch(page.name, searchQuery) : page.name}
          </Link>

          {hasSubPages && (
            <button
              className={`p-2 rounded-full ${searchTransition} ${
                darkMode
                  ? 'hover:bg-gray-700/30 text-gray-400 hover:text-white'
                  : 'hover:bg-gray-200 text-gray-500 hover:text-teal-600'
              }`}
              onClick={toggleSubMenu}
              aria-label={isOpen ? 'Свернуть' : 'Развернуть'}
            >
              {isOpen ? (
                <ChevronUpIcon className="h-4 w-4" />
              ) : (
                <ChevronDownIcon className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        {shouldShowSubMenu && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`ml-4 pl-2 border-l ${
              darkMode ? 'border-gray-700' : 'border-gray-200'
            } ${searchTransition}`}
          >
            <AnimatePresence>
              {page.subPages?.map((subPage) => (
                <PageItem
                  key={`${page.name}-${subPage.name}`}
                  page={subPage}
                  setActiveSection={setActiveSection}
                  depth={depth + 1}
                  searchQuery={searchQuery}
                  darkMode={darkMode}
                  onLinkClick={onLinkClick}
                  isSearchResult={isSearchResult}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </motion.div>
    );
  }
);

/* ---------- sidebar ---------- */
const Sidebar: React.FC<SidebarProps> = memo(
  ({
    setActiveSection,
    darkMode = false,
    onLinkClick,
    isExpanded = true,
    setIsExpanded,
  }) => {
    const { user } = useContext(AuthContext) || {};
    const { settings } = useAppContext();
    const [searchQuery, setSearchQuery] = useState('');
    const [debouncedQuery, setDebouncedQuery] = useState('');
    const [showNotifications, setShowNotifications] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    const currentDarkMode = darkMode ?? settings.darkMode;

    useEffect(() => {
      const timer = setTimeout(() => setDebouncedQuery(searchQuery), 200);
      return () => clearTimeout(timer);
    }, [searchQuery]);

    const toggleSidebar = useCallback(() => {
      setIsExpanded?.(!isExpanded);
    }, [isExpanded, setIsExpanded]);

    const filteredPages = useMemo(() => {
      if (!debouncedQuery) return sidebarPages;
      const searchLower = debouncedQuery.toLowerCase();
      const results = new Set<string>();
      const searchInPages = (pages: Page[], path: string[] = []) => {
        pages.forEach((page) => {
          const currentPath = [...path, page.name];
          if (page.name.toLowerCase().includes(searchLower))
            currentPath.forEach((p) => results.add(p));
          if (page.subPages) searchInPages(page.subPages, currentPath);
        });
      };
      searchInPages(sidebarPages);
      const buildResultTree = (pages: Page[]): Page[] =>
        pages
          .filter(
            (page) =>
              results.has(page.name) ||
              (page.subPages && buildResultTree(page.subPages).length > 0)
          )
          .map((page) => ({
            ...page,
            subPages: page.subPages ? buildResultTree(page.subPages) : undefined,
          }));
      return buildResultTree(sidebarPages);
    }, [debouncedQuery]);

    const clearSearch = useCallback(() => {
      setSearchQuery('');
      setDebouncedQuery('');
    }, []);

    const sidebarWidth = isExpanded ? 280 : 80;

    return (
      <aside
        className={`flex flex-col h-screen ${searchTransition} ${
          currentDarkMode ? 'bg-gray-800' : 'bg-white'
        }`}
        style={{ width: `${sidebarWidth}px` }}
      >
        {/* ---- beautiful toggle ---- */}
        <button
          onClick={toggleSidebar}
          className={`absolute top-1/2 -translate-y-1/2 -right-4 z-20
                      w-6 h-20 flex items-center justify-center
                      bg-white dark:bg-gray-700
                      border border-l-0 rounded-r-xl shadow-lg
                      hover:bg-teal-500 dark:hover:bg-teal-600
                      text-gray-700 dark:text-gray-200
                      transition-all duration-200`}
          aria-label={isExpanded ? 'Collapse' : 'Expand'}
        >
          {isExpanded ? (
            <ChevronUpIcon className="h-5 w-5 rotate-90" />
          ) : (
            <ChevronDownIcon className="h-5 w-5 rotate-90" />
          )}
        </button>

        {/* ---- expanded ---- */}
        {isExpanded && (
          <>
            <div className="p-5 pb-0">
              <motion.h1
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`text-2xl font-bold mb-6 ${
                  currentDarkMode ? 'text-teal-400' : 'text-teal-600'
                }`}
              >
                Lory.co
              </motion.h1>

              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className={`relative mb-4 ${searchTransition}`}
              >
                <div
                  className={`absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none ${
                    currentDarkMode ? 'text-gray-400' : 'text-gray-500'
                  }`}
                >
                  <MagnifyingGlassIcon
                    className={`h-5 w-5 ${searchTransition} ${
                      isSearchFocused
                        ? currentDarkMode
                          ? 'text-teal-400'
                          : 'text-teal-600'
                        : ''
                    }`}
                  />
                </div>

                <input
                  type="text"
                  placeholder="Поиск..."
                  className={`w-full pl-10 pr-8 py-2 rounded-xl border ${searchTransition} ${
                    currentDarkMode
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-teal-500'
                      : 'border-gray-300 focus:border-teal-400'
                  } focus:ring-2 ${
                    currentDarkMode ? 'focus:ring-teal-500/30' : 'focus:ring-teal-200'
                  } focus:outline-none`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                />

                {searchQuery && (
                  <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={clearSearch}
                    className={`absolute inset-y-0 right-0 pr-3 flex items-center ${searchTransition} ${
                      currentDarkMode
                        ? 'text-gray-400 hover:text-gray-300'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                    aria-label="Очистить поиск"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </motion.button>
                )}
              </motion.div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-2">
              <motion.nav
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-1"
              >
                <AnimatePresence mode="wait">
                  {filteredPages.length ? (
                    filteredPages.map((page, i) => (
                      <PageItem
                        key={`root-${i}-${page.name}`}
                        page={page}
                        setActiveSection={setActiveSection}
                        searchQuery={debouncedQuery}
                        darkMode={currentDarkMode}
                        onLinkClick={onLinkClick}
                        isSearchResult={!!debouncedQuery}
                      />
                    ))
                  ) : debouncedQuery ? (
                    <motion.div
                      variants={itemVariants}
                      className={`text-center py-6 ${
                        currentDarkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}
                    >
                      <p className="mb-2">Ничего не найдено</p>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={clearSearch}
                        className={`text-sm px-3 py-1 rounded-lg ${searchTransition} ${
                          currentDarkMode
                            ? 'text-teal-400 hover:bg-gray-700/50'
                            : 'text-teal-600 hover:bg-gray-100'
                        }`}
                      >
                        Очистить поиск
                      </motion.button>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.nav>
            </div>

            <div
              className={`p-5 border-t ${searchTransition} ${
                currentDarkMode ? 'border-gray-700' : 'border-gray-200'
              }`}
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center justify-between"
              >
                {user ? (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowNotifications(!showNotifications)}
                      className={`p-2 rounded-full relative ${searchTransition} ${
                        currentDarkMode
                          ? 'hover:bg-gray-700/50 text-gray-300 hover:text-white'
                          : 'hover:bg-gray-100 text-gray-600 hover:text-teal-600'
                      }`}
                    >
                      <BellIcon className="h-5 w-5" />
                      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                    </motion.button>

                    <Link
                      to="/profile"
                      className={`flex-1 ml-3 py-2 px-3 rounded-xl text-left ${searchTransition} ${
                        currentDarkMode
                          ? 'hover:bg-gray-700/50 text-gray-300'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                      onClick={() => setActiveSection('Профиль')}
                    >
                      <p className="font-medium truncate">Привет, {user.name}!</p>
                      <p className="text-xs opacity-70">Ваш профиль</p>
                    </Link>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className={`w-full py-2 px-4 rounded-xl text-center ${searchTransition} ${
                      currentDarkMode
                        ? 'bg-teal-600 hover:bg-teal-700 text-white'
                        : 'bg-teal-500 hover:bg-teal-600 text-white'
                    } font-medium`}
                    onClick={() => setActiveSection('Вход')}
                  >
                    Авторизоваться
                  </Link>
                )}
              </motion.div>
            </div>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className={`absolute right-0 bottom-16 mb-2 mr-2 w-72 rounded-xl shadow-lg border ${searchTransition} ${
                    currentDarkMode
                      ? 'bg-gray-800 border-gray-700'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <NotificationsCenter darkMode={currentDarkMode} />
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        {/* -------- collapsed mini-menu -------- */}
        {!isExpanded && (
          <div className="flex flex-col items-center h-full pt-5 pb-3">
            <div
              className={`mb-6 text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-xl ${
                currentDarkMode
                  ? 'bg-teal-600 text-white'
                  : 'bg-teal-500 text-white'
              }`}
            >
              L
            </div>

            <nav className="flex flex-col items-center space-y-3">
              {sidebarPages.slice(0, 5).map((p) => (
                <Link
                  key={p.name}
                  to={p.pathSidebar || p.path}
                  title={p.name}
                  onClick={() => setActiveSection(p.name)}
                  className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-semibold
                    ${
                      currentDarkMode
                        ? 'bg-gray-700 text-gray-300 hover:bg-teal-600 hover:text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-teal-500 hover:text-white'
                    } transition-all duration-200`}
                >
                  {p.name.charAt(0).toUpperCase()}
                </Link>
              ))}
            </nav>

            <div className="mt-auto">
              {user ? (
                <Link
                  to="/profile"
                  title={`Привет, ${user.name}!`}
                  onClick={() => setActiveSection('Профиль')}
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
                    ${
                      currentDarkMode
                        ? 'bg-teal-600 text-white'
                        : 'bg-teal-500 text-white'
                    }`}
                >
                  {user.name.charAt(0).toUpperCase()}
                </Link>
              ) : (
                <Link
                  to="/login"
                  title="Авторизоваться"
                  onClick={() => setActiveSection('Вход')}
                  className={`w-10 h-10 rounded-full flex items-center justify-center
                    ${
                      currentDarkMode
                        ? 'bg-gray-700 text-gray-300 hover:bg-teal-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-teal-500'
                    } transition-colors duration-200`}
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
                    />
                  </svg>
                </Link>
              )}
            </div>
          </div>
        )}
      </aside>
    );
  }
);

export default Sidebar;