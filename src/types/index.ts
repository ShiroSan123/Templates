export interface SidebarProps {
  setActiveSection: (section: string) => void;
  toggleProfile: () => void;
}

export interface BreadcrumbsProps {
  activeSection: string;
  currentPath: string; // Новый проп для текущего пути
}

export interface MainLayoutProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  children: React.ReactNode;
}

export interface AuthContextType {
  user: { id: number; email: string; name: string } | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar?: string; // URL аватара. Необязательное поле.
}

export type ProjectStatus = 'in_progress' | 'completed';

export interface Project {
  id: number;
  user_id: number;
  title: string;
  short_description: string;
  description: string;
  status: ProjectStatus;
  created_at: string;
  team_name: string;
  team_members: TeamMember[];
  technologies: string[];
  icon: string;
}

export interface Page {
  name: string;
  path: string;
  components: React.FC<{ tags?: string[] }>[];
  tags?: string[];
  showInSidebar?: boolean;
  subPages?: Page[];
}