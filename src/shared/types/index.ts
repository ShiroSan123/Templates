import { User } from "@supabase/supabase-js";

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
  user: AppUser | null;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

export interface TeamMember {
  name: string;
  role: string;
  avatar?: string; // URL аватара. Необязательное поле.
}

export type ProjectStatus = 'in_progress' | 'completed';

export interface Technology {
  name: string;
  icon: string;
  link: string;
}

export interface ProjectResults {
  users?: string;
  languages?: string;
  uptime?: string;
  feedback?: string;
}

export interface AppUser {
  id: string;
  email: string | null;
  name: string;
}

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
  previewImage: string;
  technologies: Technology[];
  features: string[];
  results: ProjectResults;
  icon: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  dateReceived: string;
  author: string;
  projectId?: number; // связь с проектом, если потребуется
}

// Статусы задач
export type TaskStatus = 'active' | 'completed' | 'rejected' | 'incoming';

// Полный тип задачи с её статусом
export type FullTask = Omit<Task, 'dueDate'> & {
  dueDate?: string; // Опционально для некоторых статусов
  status: TaskStatus;
};