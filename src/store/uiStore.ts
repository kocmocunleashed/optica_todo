import { create } from 'zustand';
import type { Task } from '../types';

interface UIStore {
  isAddSheetOpen: boolean;
  addDefaults?: Partial<Task>;
  selectedDate: Date;
  searchQuery: string;
  isSearchOpen: boolean;
  openAddSheet: (defaults?: Partial<Task>) => void;
  closeAddSheet: () => void;
  setSelectedDate: (date: Date) => void;
  setSearchQuery: (query: string) => void;
  setSearchOpen: (open: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  isAddSheetOpen: false,
  selectedDate: new Date(),
  searchQuery: '',
  isSearchOpen: false,
  openAddSheet: (defaults) => set({ isAddSheetOpen: true, addDefaults: defaults }),
  closeAddSheet: () => set({ isAddSheetOpen: false, addDefaults: undefined }),
  setSelectedDate: (date) => set({ selectedDate: date }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSearchOpen: (open) => set({ isSearchOpen: open })
}));
