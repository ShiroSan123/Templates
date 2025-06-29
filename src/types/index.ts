export type SidebarProps = {
  setActiveSection: (section: string) => void;
}

export type BreadcrumbsProps = {
  activeSection: string;
}

export type MainLayoutProps = {
  activeSection: string;
  setActiveSection: (section: string) => void;
  children: React.ReactNode;
}