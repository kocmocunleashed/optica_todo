import Dexie, { type Table } from 'dexie';
import type { List, Task } from '../types';

class InkwellDb extends Dexie {
  tasks!: Table<Task, string>;
  lists!: Table<List, string>;
  meta!: Table<{ key: string; value: unknown }, string>;

  constructor() {
    super('inkwell');
    this.version(1).stores({
      tasks: 'id, listId, dueDate, completed, sortOrder, createdAt',
      lists: 'id, name, createdAt',
      meta: 'key'
    });
  }
}

export const db = new InkwellDb();

export const defaultLists: List[] = [
  {
    id: 'personal',
    name: 'personal',
    icon: 'Feather',
    color: 'var(--ink-gold-bright)',
    taskCount: 0,
    createdAt: new Date()
  },
  {
    id: 'work',
    name: 'work',
    icon: 'BriefcaseBusiness',
    color: 'var(--ink-gold-soft)',
    taskCount: 0,
    createdAt: new Date()
  },
  {
    id: 'errands',
    name: 'errands',
    icon: 'MapPin',
    color: 'var(--ink-urgent)',
    taskCount: 0,
    createdAt: new Date()
  }
];

export async function seedDefaultLists() {
  const existing = await db.lists.count();
  if (existing === 0) {
    await db.lists.bulkAdd(defaultLists);
  }
}
