export interface SidebarProps {
  setActiveSection: (section: string) => void;
  toggleProfile: () => void;
  darkMode?: boolean;
  onLinkClick?: () => void;   // <-- новая функция для кликов
  isExpanded?: boolean;
  setIsExpanded?: (value: boolean) => void;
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
  loading: boolean;          // <-- Добавьте это свойство
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  updateEmail: (newEmail: string) => Promise<void>;
  updateName: (newName: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
  loginWithMagicLink: (email: string) => Promise<void>;
	refresh: () => Promise<void>;
}

export interface AppUser {
  id: string; // UUID
  email: string | null;
  name: string;
	avatar?: string;
	effectiveRole: string;
	role: string;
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

export type TaskAttachment = {
  name: string;        // оригинальное имя файла
  path: string;        // storage path: task-files/<taskId>/<filename>
  size: number;        // bytes
  mime?: string;       // content-type
  uploaded_at: string; // ISO
};

export interface FullTask {
  id: string;
  title: string;
  description: string;
  due_date?: string | null;
  date_received: string;
  date_completed?: string;
  author_id: string;
  assigned_to: string | null;
  status: TaskStatus;
  priority: 'low' | 'medium' | 'high' | 'heroic' | 'celestial';
  is_personal: boolean;
  __isOptimistic?: boolean; // Добавляем опциональное поле
	created_at?: string;
	attachments?: TaskAttachment[] | null;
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

// В вашем файле с типами (shared/types.ts)
export interface TaskCardProps {
  task: FullTask;
  authorName: string;
  assigneeName?: string;
  onClick: () => void;
  onDelete: () => Promise<void>;
  mode?: 'list' | 'column' | 'grid';
  /** <- здесь меняем сигнатуру: */
  onDragStart?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragEnd?:   (e: React.DragEvent<HTMLDivElement>) => void;
  draggable?: boolean;
  className?: string;
  isDeleting?: boolean;
  isOptimistic?: boolean;
	darkMode?: boolean;
}

export interface TaskColumnProps {
  title: string;
  tasks: FullTask[];
  userMap: Record<string, { id: string; name: string }>;
  onClick?: (task: FullTask) => void;
  onDelete?: (id: string) => Promise<void>;
  onDragStart?: (e: React.DragEvent<HTMLDivElement>, taskId: string, fromStatus: TaskStatus) => void;
  onDragEnd?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDrop?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragOver?: (e: React.DragEvent<HTMLDivElement>) => void;
  onDragLeave?: (e: React.DragEvent<HTMLDivElement>) => void;
  status: TaskStatus;
  isDraggingOver?: boolean;
  emptyMessage?: string;
  darkMode?: boolean;  // <-- добавьте
}

export interface AssignModalProps {
  isOpen: boolean;
  users: Array<{ id: string; name: string }>;
  onAssign: (userId: string) => void;
  onClose: () => void;
}

export interface TasksContextType {
  tasks: FullTask[];
  fetchTasks: () => Promise<void>;
  createTask: (task: Omit<FullTask, 'id'>) => Promise<void>;
  updateTaskStatus: (
    taskId: string,
    status: TaskStatus,
    options?: {
      assignedTo?: string;
      isPersonal?: boolean;
      dateCompleted?: string;
    }
  ) => Promise<void>;
  deleteTask: (taskId: string) => Promise<void>;
	updateTaskDescription: (taskId: string, description: string) => Promise<void>; 
  assignTask: (taskId: string, userId: string) => Promise<void>; // ✅
  isLoading: boolean; // Add this line
	addAttachments: (taskId: string, files: File[]) => Promise<TaskAttachment[]>; // ← было Promise<void>
  deleteAttachment: (taskId: string, path: string) => Promise<void>;
  getAttachmentUrl: (path: string) => Promise<string>;
  listFilesForTask?: (taskId: string) => Promise<any[]>;
}

// shared/types.ts
export interface Profile {
  id: string;          // == auth.users.id
  name: string;
  email?: string;
  role?: string;
  position?: string;
  image?: string;
  description?: string;
  skills: Array<{ name: string; level: number }>;
  experience: Array<{
    position: string;
    company: string;
    period: string;
    description?: string;
  }>;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
  }>;
  social_links: Record<string, string>;
}