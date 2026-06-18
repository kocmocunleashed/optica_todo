import { create } from 'zustand';
import { nanoid } from 'nanoid';
import { isSameDay, startOfDay } from 'date-fns';
import { db, defaultLists, seedDefaultLists } from '../db/inkwellDb';
import type { List, Task } from '../types';
import { createNextRepeatTask } from '../utils/taskHelpers';

interface TaskStore {
  tasks: Task[];
  lists: List[];
  activeListId: string | 'all';
  hydrated: boolean;
  hydrate: () => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  completeTask: (id: string) => Promise<void>;
  uncompleteTask: (id: string) => Promise<void>;
  reorderTasks: (activeId: string, overId: string) => Promise<void>;
  addList: (list: Omit<List, 'id' | 'createdAt'>) => Promise<void>;
  updateList: (id: string, updates: Partial<List>) => Promise<void>;
  deleteList: (id: string) => Promise<void>;
  setActiveList: (id: string | 'all') => void;
  getTasksForDate: (date: Date) => Task[];
  getTasksByList: (listId: string) => Task[];
  getOverdueTasks: () => Task[];
  getTodayTasks: () => Task[];
}

function withCounts(tasks: Task[], lists: List[]) {
  return lists.map((list) => ({
    ...list,
    taskCount: tasks.filter((task) => task.listId === list.id && !task.completed).length
  }));
}

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  lists: defaultLists,
  activeListId: 'all',
  hydrated: false,
  hydrate: async () => {
    await seedDefaultLists();
    const [tasks, lists] = await Promise.all([db.tasks.orderBy('sortOrder').toArray(), db.lists.toArray()]);
    set({ tasks, lists: withCounts(tasks, lists), hydrated: true });
  },
  addTask: async (task) => {
    const now = new Date();
    const newTask: Task = { ...task, id: nanoid(), createdAt: now, updatedAt: now };
    await db.tasks.add(newTask);
    const tasks = [...get().tasks, newTask].sort((a, b) => a.sortOrder - b.sortOrder);
    set({ tasks, lists: withCounts(tasks, get().lists) });
  },
  updateTask: async (id, updates) => {
    const tasks = get().tasks.map((task) => (task.id === id ? { ...task, ...updates, updatedAt: new Date() } : task));
    const updated = tasks.find((task) => task.id === id);
    if (updated) await db.tasks.put(updated);
    set({ tasks, lists: withCounts(tasks, get().lists) });
  },
  deleteTask: async (id) => {
    await db.tasks.delete(id);
    const tasks = get().tasks.filter((task) => task.id !== id);
    set({ tasks, lists: withCounts(tasks, get().lists) });
  },
  completeTask: async (id) => {
    const task = get().tasks.find((item) => item.id === id);
    if (!task) return;
    const updated = { ...task, completed: true, completedAt: new Date(), updatedAt: new Date() };
    const repeatTask = createNextRepeatTask(updated);
    await db.tasks.put(updated);
    if (repeatTask) await db.tasks.add(repeatTask);
    const tasks = get().tasks.map((item) => (item.id === id ? updated : item));
    const nextTasks = repeatTask ? [...tasks, repeatTask] : tasks;
    set({ tasks: nextTasks, lists: withCounts(nextTasks, get().lists) });
  },
  uncompleteTask: async (id) => {
    await get().updateTask(id, { completed: false, completedAt: undefined });
  },
  reorderTasks: async (activeId, overId) => {
    const tasks = [...get().tasks];
    const activeIndex = tasks.findIndex((task) => task.id === activeId);
    const overIndex = tasks.findIndex((task) => task.id === overId);
    if (activeIndex < 0 || overIndex < 0) return;
    const [active] = tasks.splice(activeIndex, 1);
    tasks.splice(overIndex, 0, active);
    const reordered = tasks.map((task, sortOrder) => ({ ...task, sortOrder }));
    await db.tasks.bulkPut(reordered);
    set({ tasks: reordered });
  },
  addList: async (list) => {
    const newList: List = { ...list, id: nanoid(), createdAt: new Date() };
    await db.lists.add(newList);
    set({ lists: withCounts(get().tasks, [...get().lists, newList]) });
  },
  updateList: async (id, updates) => {
    const lists = get().lists.map((list) => (list.id === id ? { ...list, ...updates } : list));
    const updated = lists.find((list) => list.id === id);
    if (updated) await db.lists.put(updated);
    set({ lists: withCounts(get().tasks, lists) });
  },
  deleteList: async (id) => {
    const fallback = 'personal';
    const tasks = get().tasks.map((task) => (task.listId === id ? { ...task, listId: fallback } : task));
    await db.transaction('rw', db.lists, db.tasks, async () => {
      await db.lists.delete(id);
      await db.tasks.bulkPut(tasks);
    });
    set({ tasks, lists: withCounts(tasks, get().lists.filter((list) => list.id !== id)) });
  },
  setActiveList: (id) => set({ activeListId: id }),
  getTasksForDate: (date) => get().tasks.filter((task) => task.dueDate && isSameDay(task.dueDate, date)),
  getTasksByList: (listId) => get().tasks.filter((task) => listId === 'all' || task.listId === listId),
  getOverdueTasks: () => get().tasks.filter((task) => task.dueDate && !task.completed && task.dueDate < startOfDay(new Date())),
  getTodayTasks: () =>
    get().tasks.filter((task) => (task.dueDate && isSameDay(task.dueDate, new Date())) || (!task.dueDate && isSameDay(task.createdAt, new Date())))
}));
