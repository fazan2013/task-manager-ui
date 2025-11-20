export interface Task {
  id: number;
  title: string;
  description?: string;
  dueDate?: string;
  isCompleted: boolean;
  priority: number;
  createdAt: string;
  updatedAt?: string;
}
