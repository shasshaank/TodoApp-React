

export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: Date;
  deadline: Date;
  priority: TaskPriority;
  isCompleted: boolean;
  userId: string;
}

export interface User {
  uid: string;
  email: string | null;
}