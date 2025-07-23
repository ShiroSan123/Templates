// src/components/Sidebar/Sidebar.tsx
import React, {
  useCallback,
  useMemo,
  useState,
  useEffect,
  useContext,
  useRef,
  lazy,
  Suspense,
} from 'react';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/outline';

import { AuthContext } from '@/shared/context/AuthContext';
import { SidebarProps } from '@/shared/types';
import { filterPages } from '@/shared/utils/search';

import { useAppContext } from '@/app/AppContext';
import { sidebarPages } from '@/data/pages';

import { SidebarHeader } from './SidebarHeader';
import { SidebarSearch } from './SidebarSearch';
import { SidebarNav } from './SidebarNav';
import { SidebarFooter } from './SidebarFooter';

import { useToggle } from '@/shared/hooks/useToggle';
import { useClickOutside } from '@/shared/hooks/useClickOutside';

const searchTransition = 'transition-all duration-300 ease-in-out';

// Ленивая загрузка NotificationsCenter
const NotificationsCenter = lazy(() => import('../Notification'));

declare global {
  interface Window {
    dataLayer: any[];
  }
}

export const Sidebar: React.FC<SidebarProps> = ({
  setActiveSection,
  darkMode,
  onLinkClick,
  isExpanded = true,
  setIsExpanded,
}) => {
  const { user } = useContext(AuthContext) || {};
  const { settings } = useAppContext();

  /* ------------------ поиск ------------------ */
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  /* ------------------ уведомления ------------------ */
  const notificationsRef = useRef<HTMLDivElement>(null);
  const { open: showNotifications, toggle: toggleNotifications, off: closeNotifications } =
    useToggle(false);
  useClickOutside(notificationsRef, closeNotifications, showNotifications);

  /* ------------------ данные ------------------ */
  const currentDarkMode = darkMode ?? settings.darkMode;

  const toggleSidebar = useCallback(() => {
    setIsExpanded?.(!isExpanded);
    if (window.dataLayer) {
      window.dataLayer.push({
        event: 'toggle_sidebar',
        action: isExpanded ? 'collapse' : 'expand',
      });
    }
  }, [isExpanded, setIsExpanded]);

  const filteredPages = useMemo(
    () => filterPages(sidebarPages, debouncedQuery),
    [debouncedQuery]
  );

  const sidebarWidth = isExpanded ? 280 : 80;

  /* -------------------------------------------------- */
  return (
    <aside
      className={`
        flex flex-col h-screen
        ${currentDarkMode ? 'bg-gray-800' : 'bg-white'}
        transition-all duration-300 ease-in-out
      `}
      style={{ width: `${sidebarWidth}px` }}
    >
      {/* кнопка сворачивания */}
      <button
        onClick={toggleSidebar}
        className="
          absolute top-1/2 -translate-y-1/2 -right-4
          w-6 h-20 flex items-center justify-center
          bg-white dark:bg-gray-700
          border border-l-0 rounded-r-xl shadow-lg
          hover:bg-teal-500 dark:hover:bg-teal-600
          text-gray-700 dark:text-gray-200
          transition-all duration-200 z-30
        "
      >
        {isExpanded ? (
          <ChevronUpIcon className="h-5 w-5 rotate-90" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 rotate-90" />
        )}
      </button>

      {/* ------------------ развёрнутый вид ------------------ */}
      {isExpanded ? (
        <>
          <div className="p-5 pb-0">
            <SidebarHeader darkMode={currentDarkMode} />
            <SidebarSearch
              value={searchQuery}
              onChange={setSearchQuery}
              darkMode={currentDarkMode}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              isFocused={isSearchFocused}
            />
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-2">
            <SidebarNav
              pages={filteredPages}
              setActiveSection={setActiveSection}
              searchQuery={debouncedQuery}
              darkMode={currentDarkMode}
              onLinkClick={onLinkClick}
              isSearchResult={!!debouncedQuery}
            />
          </div>

          <SidebarFooter
            darkMode={currentDarkMode}
            user={user}
            setActiveSection={setActiveSection}
            showNotifications={showNotifications}
            toggleNotifications={toggleNotifications}
          />

          {/* панель уведомлений с ленивой загрузкой */}
          {showNotifications &&
            createPortal(
              <Suspense
                fallback={
                  <div className="p-4 text-sm">
                    {currentDarkMode ? 'Загрузка уведомлений...' : 'Загрузка уведомлений...'}
                  </div>
                }
              >
                <motion.div
                  ref={notificationsRef}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className={`absolute left-0 bottom-16 mb-2 mr-2 w-72 rounded-xl shadow-lg border ${searchTransition} ${
                    currentDarkMode
                      ? 'bg-gray-800 border-gray-700'
                      : 'bg-white border-gray-200'
                  }`}
                >
                  <NotificationsCenter darkMode={currentDarkMode} />
                </motion.div>
              </Suspense>,
              document.body
            )}
        </>
      ) : (
        /* ------------------ свёрнутый вид ------------------ */
        <CollapsedMiniMenu
          darkMode={currentDarkMode}
          user={user}
          setActiveSection={setActiveSection}
        />
      )}
    </aside>
  );
};

/* ========================================================= */
/* CollapsedMiniMenu – с аналитикой */
/* ========================================================= */
const CollapsedMiniMenu: React.FC<{
  darkMode: boolean;
  user?: any;
  setActiveSection: (name: string) => void;
}> = ({ darkMode, user, setActiveSection }) => (
  <div className="flex flex-col items-center h-full pt-5 pb-3">
    <div
      className={`mb-6 text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-xl ${
        darkMode ? 'bg-teal-600 text-white' : 'bg-teal-500 text-white'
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
          onClick={() => {
            setActiveSection(p.name);
            if (window.dataLayer) {
              window.dataLayer.push({
                event: 'navigate',
                page: p.name,
                path: p.path,
                mode: 'collapsed',
              });
            }
          }}
          className={`w-10 h-10 flex items-center justify-center rounded-full text-sm font-semibold
            ${
              darkMode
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
          onClick={() => {
            setActiveSection('Профиль');
            if (window.dataLayer) {
              window.dataLayer.push({
                event: 'navigate',
                page: 'Профиль',
                path: '/profile',
                mode: 'collapsed',
              });
            }
          }}
          className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold
            ${darkMode ? 'bg-teal-600 text-white' : 'bg-teal-500 text-white'}`}
        >
          {user.name.charAt(0).toUpperCase()}
        </Link>
      ) : (
        <Link
          to="/login"
          title="Авторизоваться"
          onClick={() => {
            setActiveSection('Вход');
            if (window.dataLayer) {
              window.dataLayer.push({
                event: 'navigate',
                page: 'Вход',
                path: '/login',
                mode: 'collapsed',
              });
            }
          }}
          className={`w-10 h-10 rounded-full flex items-center justify-center
            ${
              darkMode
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
);

export default Sidebar;