export interface RepeatConfig {
  frequency: 'daily' | 'weekly' | 'monthly' | 'custom';
  interval: number;
  daysOfWeek?: number[];
  endDate?: Date;
}

export interface Subtask {
  id: string;
  text: string;
  completed: boolean;
}

export interface Task {
  id: string;
  text: string;
  notes?: string;
  listId: string;
  priority: 0 | 1 | 2 | 3;
  dueDate?: Date;
  dueTime?: string;
  completed: boolean;
  completedAt?: Date;
  subtasks: Subtask[];
  tags: string[];
  repeat?: RepeatConfig;
  createdAt: Date;
  updatedAt: Date;
  sortOrder: number;
}

export interface List {
  id: string;
  name: string;
  icon: string;
  color: string;
  taskCount: number;
  createdAt: Date;
}
