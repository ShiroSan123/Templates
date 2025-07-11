export interface SidebarProps {
  setActiveSection: (section: string) => void;
  toggleProfile: () => void;
}

export interface BreadcrumbsProps {
  activeSection: string;
  currentPath: string;
}

export interface MainLayoutProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  children: React.ReactNode;
}

export interface AuthContextType {
  user: AppUser | null;
  login: (email: string, password: string) => Promise<void>;
	loginWithMagicLink: (email: string) => Promise<void>; // ✅ добавлено
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
	updateEmail: (newEmail: string) => Promise<any>;
	updateName: (newName: string) => Promise<any>;
	updatePassword: (newPassword: string) => Promise<any>;
	resetPassword: (email: string) => Promise<any>;
}

export interface AppUser {
  id: string; // UUID
  email: string | null;
  name: string;
	avatar?: string;
	role?: string; // добавлено
}

export interface TeamMember {
  name: string;
  role: string;
  avatar?: string;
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

// !!!! Поменять на string 
export interface Project {
  id: number; // UUID
  user_id: number; // UUID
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
  projectId?: string; // UUID, если используется связь с project
}

export type TaskStatus = 'active' | 'completed' | 'rejected' | 'incoming' | 'completedLate' | 'assigned';

export interface FullTask {
  id: string;
  title: string;
  description: string;
  due_date?: string;
  date_received: string;
  date_completed?: string;
  author_id: string;
  assigned_to: string | null;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high';
  is_personal: boolean;
}

export interface TasksDashboardProps {
  tasks: FullTask[];
}

export interface WorkloadChartProps {
  tasks: FullTask[];
  users: Record<string, AppUser>;
}

export interface UserWorkload {
  name: string;
  active: number;
  completed: number;
}

export interface ReportsModalProps {
  onClose: () => void;
  tasks: FullTask[];
  users: Record<string, AppUser>;
}

export interface TaskCardProps {
  task: FullTask;
  authorName: string;
  assigneeName?: string;
  onClick: () => void;
  onDelete: () => void;
  mode: 'list' | 'column';
  onDragStart: () => void;
  onDragEnd: () => void;
  draggable?: boolean;
}

export interface TaskColumnProps {
  title: string;
  tasks: FullTask[];
  userMap: Record<string, { id: string; name: string }>;
  onClick: (task: FullTask) => void;
  onDelete: (id: string) => Promise<void>;
  onDragStart: (taskId: string, status: TaskStatus) => void;
  onDragEnd: () => void;
  onDrop: () => void;
  onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave: () => void;
  status: TaskStatus | 'assigned';
  isDraggingOver: boolean;
  emptyMessage?: string;
}

export interface TasksContextType {
  tasks: FullTask[];
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<FullTask, 'id'>) => Promise<void>;
  updateTaskStatus: (
    taskId: string,
    status: TaskStatus,
    assignedTo?: string,
    date_completed?: string
  ) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
  assignTask: (taskId: string, userId: string) => Promise<void>;
}