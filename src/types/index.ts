export interface SidebarProps {
  setActiveSection: (section: string) => void;
}

export interface BreadcrumbsProps {
  activeSection: string;
}

export interface MainLayoutProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  children: React.ReactNode;
}