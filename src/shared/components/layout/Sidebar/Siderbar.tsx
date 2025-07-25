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

import {
  HomeIcon,
  DocumentTextIcon,
  CogIcon,
  ChartBarIcon,
  UsersIcon,
  QuestionMarkCircleIcon,
  ArrowRightOnRectangleIcon,
} from '@heroicons/react/24/outline';

import { AuthContext } from '@/shared/context/AuthContext';
import { SidebarProps } from '@/shared/types';
import { filterPages } from '@/shared/utils/search';
import { sidebarPages } from '@/data/pages';

import { SidebarHeader } from './SidebarHeader';
import { SidebarSearch } from './SidebarSearch';
import { SidebarNav } from './SidebarNav';
import { SidebarFooter } from './SidebarFooter';
import { sidebarTheme } from './Sidebar.theme';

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
  onLinkClick,
  isExpanded = true,
  setIsExpanded,
}) => {
  const { user } = useContext(AuthContext) || {};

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
  const toggleSidebar = useCallback(() => {
    setIsExpanded?.(!isExpanded);
    window.dataLayer?.push({
      event: 'toggle_sidebar',
      action: isExpanded ? 'collapse' : 'expand',
    });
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
        flex flex-col h-screen border-r
        ${sidebarTheme.base.bg}
        transition-all duration-300 ease-in-out
      `}
      style={{ width: `${sidebarWidth}px` }}
    >
      {/* кнопка сворачивания */}
      <button
        onClick={toggleSidebar}
        className="
          absolute top-1/2 -translate-y-1/2 -right-6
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
            <SidebarHeader />
            <SidebarSearch
              value={searchQuery}
              onChange={setSearchQuery}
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
              onLinkClick={onLinkClick}
              isSearchResult={!!debouncedQuery}
            />
          </div>

          <SidebarFooter
            user={user}
            setActiveSection={setActiveSection}
            showNotifications={showNotifications}
            toggleNotifications={toggleNotifications}
          />

          {/* панель уведомлений */}
          {showNotifications &&
            createPortal(
              <Suspense
                fallback={
                  <div className="p-4 text-sm">Загрузка уведомлений...</div>
                }
              >
                <motion.div
                  ref={notificationsRef}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className={`
                    absolute left-0 bottom-16 mb-2 mr-2 w-72 rounded-xl shadow-lg border
                    ${sidebarTheme.base.bg} ${sidebarTheme.base.border}
                    ${searchTransition}
                  `}
                >
                  <NotificationsCenter />
                </motion.div>
              </Suspense>,
              document.body
            )}
        </>
      ) : (
        <CollapsedMiniMenu user={user} setActiveSection={setActiveSection} />
      )}
    </aside>
  );
};

/* =========================================================
   CollapsedMiniMenu – красивые иконки + темная тема
   ========================================================= */
const CollapsedMiniMenu: React.FC<{
  user?: any;
  setActiveSection: (name: string) => void;
}> = ({ user, setActiveSection }) => {
  const navIcons = [
    <HomeIcon className="w-5 h-5" />,
    <DocumentTextIcon className="w-5 h-5" />,
    <CogIcon className="w-5 h-5" />,
    <ChartBarIcon className="w-5 h-5" />,
    <UsersIcon className="w-5 h-5" />,
  ];

  return (
    <div
      className={`
        flex flex-col items-center h-full pt-5 pb-3
        bg-[var(--color-sidebar-bg)]
        text-[var(--color-sidebar-text)]
        dark:bg-gray-900 dark:text-gray-300
      `}
    >
      {/* Лого */}
      <div
        className={`
          mb-6 text-2xl font-bold
          w-10 h-10 flex items-center justify-center
          rounded-xl bg-gradient-to-br from-teal-400 to-teal-600
          text-white shadow-md
        `}
      >
        L
      </div>

      {/* Навигация */}
      <nav className="flex flex-col items-center space-y-3">
        {sidebarPages.slice(0, 5).map((p, idx) => (
          <Link
            key={p.name}
            to={p.pathSidebar || p.path}
            title={p.name}
            onClick={() => {
              setActiveSection(p.name);
              window.dataLayer?.push({
                event: 'navigate',
                page: p.name,
                path: p.path,
                mode: 'collapsed',
              });
            }}
            className={`
              w-10 h-10 flex items-center justify-center
              rounded-full
              text-[var(--color-sidebar-text-subtle)]
              hover:text-[var(--color-sidebar-accent)]
              hover:bg-[var(--color-sidebar-hover-bg)]
              focus:outline-none focus-visible:ring-2
              focus-visible:ring-[var(--color-sidebar-accent)]/70
              transition-all duration-200
              dark:hover:text-teal-400 dark:hover:bg-gray-700
            `}
          >
            {navIcons[idx] ?? <QuestionMarkCircleIcon className="w-5 h-5" />}
          </Link>
        ))}
      </nav>

      {/* Профиль / Вход */}
      <div className="mt-auto">
        {user ? (
          <Link
            to="/profile"
            title={`Привет, ${user.name}!`}
            onClick={() => {
              setActiveSection('Профиль');
              window.dataLayer?.push({
                event: 'navigate',
                page: 'Профиль',
                path: '/profile',
                mode: 'collapsed',
              });
            }}
            className={`
              w-10 h-10 rounded-full flex items-center justify-center
              bg-gradient-to-br from-indigo-400 to-indigo-600
              text-white font-bold shadow-md
              hover:scale-110 transition-transform duration-200
            `}
          >
            {user.name.charAt(0).toUpperCase()}
          </Link>
        ) : (
          <Link
            to="/login"
            title="Авторизоваться"
            onClick={() => {
              setActiveSection('Вход');
              window.dataLayer?.push({
                event: 'navigate',
                page: 'Вход',
                path: '/login',
                mode: 'collapsed',
              });
            }}
            className={`
              w-10 h-10 rounded-full flex items-center justify-center
              text-[var(--color-sidebar-text-subtle)]
              hover:text-[var(--color-sidebar-accent)]
              hover:bg-[var(--color-sidebar-hover-bg)]
              dark:hover:text-teal-400 dark:hover:bg-gray-700
              transition-colors duration-200
            `}
          >
            <ArrowRightOnRectangleIcon className="w-5 h-5" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;