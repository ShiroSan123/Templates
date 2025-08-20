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
  CalendarDaysIcon,
  BuildingOffice2Icon,
  SparklesIcon,
  PencilIcon,
} from '@heroicons/react/24/outline';

import { useAuth } from '@/shared/context/AuthContext';
import { SidebarProps } from '@/shared/types';
import { filterPages } from '@/shared/utils/search';
import { sidebarPages } from '@/data/pages';

import { SidebarHeader } from './SidebarHeader';
import { SidebarSearch } from './SidebarSearch';
import { SidebarNav } from './SidebarNav';
import { SidebarFooter } from './SidebarFooter';

import { useToggle } from '@/shared/hooks/useToggle';
import { useClickOutside } from '@/shared/hooks/useClickOutside';
import { useAppContext } from '@/app/AppContext';

const searchTransition = 'transition-all duration-300 ease-in-out';
const NotificationsCenter = lazy(() => import('../Notification'));

declare global {
  interface Window {
    dataLayer: any[];
  }
}

// ====== ИКОНКИ ПО ИМЕНИ ======
const iconMap: Record<string, React.ElementType> = {
  Главная: HomeIcon,
  Настройки: CogIcon,
  Профиль: UsersIcon,
  Задачи: DocumentTextIcon,
  Компании: BuildingOffice2Icon,
  Календарь: CalendarDaysIcon,
  'Приборная панель': ChartBarIcon, // ✅ исправлено
  'AI Чат': SparklesIcon,
  Пометки: PencilIcon,
};

// ====== ФИЛЬТР ПО РОЛИ ======
const getSidebarByRole = (role?: string) => {
  return sidebarPages.filter((page) => {
    switch (role) {
      case 'cto':
        return true; // всё
      case 'cmpown':
        return ['Главная', 'Задачи', 'Профиль', 'AI Чат', 'Настройки', 'Приборная панель', 'Компании'].includes(page.name);
      case 'authenticated':
        return ['Главная', 'Задачи', 'Профиль', 'AI Чат', 'Настройки', 'Компании'].includes(page.name);
      default:
        return ['Главная', 'Профиль', 'Настройки', 'Компании'].includes(page.name);
    }
  });
};

export const Sidebar: React.FC<SidebarProps> = ({
  setActiveSection,
  onLinkClick,
  isExpanded = true,
  setIsExpanded,
}) => {
  const { user } = useAuth();
  const { settings } = useAppContext();
	const dark = settings.darkMode;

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
    () => filterPages(getSidebarByRole(user?.role), debouncedQuery),
    [debouncedQuery, user?.role]
  );

  const sidebarWidth = isExpanded ? 280 : 80;
	const currentDarkMode = settings.darkMode;

  return (
    <aside
			className={`flex flex-col h-screen border-r transition-all duration-300 z-50
				${settings.darkMode
					? 'bg-gray-800/70 border-gray-600'
					: 'bg-[rgba(229,231,235,0.7)] border-[rgba(79,209,197,0.5)]'
				}`}
			style={{ width: `${sidebarWidth}px` }}
		>
      <button
				onClick={toggleSidebar}
				className={`absolute z-[9999] hidden md:flex top-1/2 -translate-y-1/2 -right-6 w-6 h-20 bg-white dark:bg-gray-700 border border-l-0 ${dark ? 'border-gray-600' : 'border-[rgba(79,209,197,0.5)]'} rounded-r-xl shadow-lg items-center justify-center hover:bg-teal-500 dark:hover:bg-teal-600`}
			>
        {isExpanded ? (
          <ChevronUpIcon className="h-5 w-5 rotate-90 text-slate-300" />
        ) : (
          <ChevronDownIcon className="h-5 w-5 rotate-90 text-slate-300" />
        )}
      </button>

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
              iconMap={iconMap}
              darkMode={settings.darkMode}
            />
          </div>

          <SidebarFooter
            user={user}
            setActiveSection={setActiveSection}
            showNotifications={showNotifications}
            toggleNotifications={toggleNotifications}
          />

          {showNotifications &&
            createPortal(
              <Suspense fallback={<div className="p-4 text-sm">Загрузка уведомлений...</div>}>
                <motion.div
                  ref={notificationsRef}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className={`absolute left-0 bottom-16 mb-2 mr-2 w-72 rounded-xl shadow-lg border ${settings.darkMode
										? 'bg-gray-800/70 text-gray-300'
										: 'bg-[rgba(229,231,235,0.7)] text-neutral-700'
									} ${searchTransition}`}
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

const CollapsedMiniMenu: React.FC<{
  user?: { id: string; name: string; role?: string } | null;
  setActiveSection: (name: string) => void;
}> = ({ user, setActiveSection }) => {
  const pages = getSidebarByRole(user?.role);
	const { settings } = useAppContext();

  const iconMap: Record<string, React.ElementType> = {
    Главная: HomeIcon,
    Настройки: CogIcon,
    Профиль: UsersIcon,
    Задачи: DocumentTextIcon,
    Компании: BuildingOffice2Icon,
    Календарь: CalendarDaysIcon,
    'Приборная панель': ChartBarIcon, // ✅ исправлено
    'AI Чат': SparklesIcon,
  };

  return (
    <div className={`flex flex-col items-center h-full pt-5 pb-3 transition-colors
			${settings.darkMode
				? 'bg-gray-800/70 text-gray-300'
				: 'bg-[rgba(229,231,235,0.7)] text-neutral-700'
			}`}>
      <div className="mb-6 text-2xl font-bold w-10 h-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 text-white shadow-md">
        L
      </div>

      <nav className="flex flex-col items-center space-y-3">
        {pages.map((p) => {
          const Icon = iconMap[p.name];
          return (
            <Link
              key={p.name}
              to={p.pathSidebar || p.path}
              title={p.name}
              onClick={() => {
                setActiveSection(p.name);
                window.dataLayer?.push({ event: 'navigate', page: p.name, path: p.path, mode: 'collapsed' });
              }}
              className="w-10 h-10 flex items-center justify-center rounded-full text-[var(--color-sidebar-text-subtle)] hover:text-[var(--color-sidebar-accent)] hover:bg-[var(--color-sidebar-hover-bg)] transition-all"
            >
              {Icon && <Icon className="w-5 h-5" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        {user ? (
          <Link
            to="/profile"
            title={`Привет, ${user.name}!`}
            onClick={() => setActiveSection('Профиль')}
            className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-indigo-400 to-indigo-600 text-white font-bold shadow-md hover:scale-110 transition-transform"
          >
            {user.name.charAt(0).toUpperCase()}
          </Link>
        ) : (
          <Link
            to="/login"
            title="Авторизоваться"
            onClick={() => setActiveSection('Вход')}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[var(--color-sidebar-text-subtle)] hover:text-[var(--color-sidebar-accent)] hover:bg-[var(--color-sidebar-hover-bg)] transition-colors"
          >
          </Link>
        )}
      </div>
    </div>
  );
};

export default Sidebar;