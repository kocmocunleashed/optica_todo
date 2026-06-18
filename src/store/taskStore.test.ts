import { describe, expect, it } from 'vitest';
import { addDays, startOfDay } from 'date-fns';
import type { Task } from '../types';
import { createNextRepeatTask, subtaskProgress } from '../utils/taskHelpers';

const baseTask: Task = {
  id: 'task-1',
  text: 'write with better ink',
  listId: 'personal',
  priority: 0,
  dueDate: startOfDay(new Date()),
  completed: true,
  subtasks: [],
  tags: [],
  repeat: { frequency: 'daily', interval: 2 },
  createdAt: new Date(),
  updatedAt: new Date(),
  sortOrder: 4
};

describe('task state helpers', () => {
  it('creates the next repeat instance without carrying completion state', () => {
    const next = createNextRepeatTask(baseTask);
    expect(next?.completed).toBe(false);
    expect(next?.completedAt).toBeUndefined();
    expect(next?.dueDate?.toISOString()).toBe(addDays(baseTask.dueDate!, 2).toISOString());
  });

  it('formats subtask progress from completed children', () => {
    expect(
      subtaskProgress({
        ...baseTask,
        subtasks: [
          { id: 'a', text: 'one', completed: true },
          { id: 'b', text: 'two', completed: false },
          { id: 'c', text: 'three', completed: true }
        ]
      })
    ).toBe('2/3');
  });
});
