import { isAfter, isBefore, isSameDay, startOfDay } from 'date-fns';
import { useMemo } from 'react';
import type { Task } from '../types';

export function useTaskGroups(tasks: Task[]) {
  return useMemo(() => {
    const today = startOfDay(new Date());
    const visible = tasks.filter((task) => !task.completed).sort((a, b) => a.sortOrder - b.sortOrder);
    return {
      overdue: visible.filter((task) => task.dueDate && isBefore(task.dueDate, today)),
      today: visible.filter((task) => (task.dueDate && isSameDay(task.dueDate, today)) || (!task.dueDate && isSameDay(task.createdAt, today))),
      upcoming: visible.filter((task) => task.dueDate && isAfter(task.dueDate, today) && !isSameDay(task.dueDate, today)),
      someday: visible.filter((task) => !task.dueDate && !isSameDay(task.createdAt, today)),
      completedToday: tasks.filter((task) => task.completed && task.completedAt && isSameDay(task.completedAt, today))
    };
  }, [tasks]);
}
