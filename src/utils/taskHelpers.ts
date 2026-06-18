import { addDays, addMonths, addWeeks, isBefore } from 'date-fns';
import type { Task } from '../types';

export function createNextRepeatTask(task: Task): Task | null {
  if (!task.repeat || !task.dueDate) return null;
  const { frequency, interval, endDate } = task.repeat;
  const step = Math.max(interval, 1);
  let nextDate = task.dueDate;
  if (frequency === 'daily' || frequency === 'custom') nextDate = addDays(task.dueDate, step);
  if (frequency === 'weekly') nextDate = addWeeks(task.dueDate, step);
  if (frequency === 'monthly') nextDate = addMonths(task.dueDate, step);
  if (endDate && isBefore(endDate, nextDate)) return null;
  return {
    ...task,
    id: crypto.randomUUID(),
    dueDate: nextDate,
    completed: false,
    completedAt: undefined,
    createdAt: new Date(),
    updatedAt: new Date(),
    sortOrder: task.sortOrder + 1
  };
}

export function subtaskProgress(task: Task) {
  if (task.subtasks.length === 0) return '';
  return `${task.subtasks.filter((subtask) => subtask.completed).length}/${task.subtasks.length}`;
}
