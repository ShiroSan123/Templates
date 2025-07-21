export type ChecklistItem = { text: string; completed: boolean };
export type Comment = { user: string; text: string; date: string };

export type RichDescription = {
  description?: string;
  checklist?: ChecklistItem[];
  comments?: Comment[];
};