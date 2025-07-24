// src/components/Sidebar/Sidebar.theme.ts
export const sidebarTheme = {
  /* Все цвета через CSS-переменные — никаких токенов light/dark */
  base: {
    bg: 'bg-[var(--color-sidebar-bg)]',
    text: 'text-[var(--color-sidebar-text)]',
    border: 'border-[var(--color-sidebar-border)]',
    hoverBg: 'hover:bg-[var(--color-sidebar-hover-bg)]',
    accent: 'text-[var(--color-sidebar-accent)]',
    accentHover: 'hover:text-[var(--color-sidebar-accent-hover)]',
    ring: 'focus-visible:ring-[var(--color-sidebar-ring)]',
  },
  /* Логотип (квадрат L) оставляем teal, но можно вынести в переменные */
  logo: 'bg-[var(--color-logo-bg)] text-[var(--color-logo-text)]',
  notificationBadge: 'bg-red-500',
};