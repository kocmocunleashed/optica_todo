import { create } from 'zustand';
import { db } from '../db/inkwellDb';

interface SettingsStore {
  defaultList: string;
  defaultDueTime: string;
  startOfWeek: 0 | 1;
  completedBehavior: 'hide' | 'collapse' | 'show';
  hapticFeedback: boolean;
  notificationsEnabled: boolean;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  updateSettings: (updates: Partial<Omit<SettingsStore, 'hydrate' | 'updateSettings' | 'hydrated'>>) => Promise<void>;
}

const defaults = {
  defaultList: 'personal',
  defaultDueTime: '09:00',
  startOfWeek: 1 as 0 | 1,
  completedBehavior: 'collapse' as const,
  hapticFeedback: true,
  notificationsEnabled: false
};

export const useSettingsStore = create<SettingsStore>((set, get) => ({
  ...defaults,
  hydrated: false,
  hydrate: async () => {
    const saved = await db.meta.get('settings');
    set({ ...(saved?.value as Partial<typeof defaults>), hydrated: true });
  },
  updateSettings: async (updates) => {
    const next = { ...get(), ...updates };
    const value = {
      defaultList: next.defaultList,
      defaultDueTime: next.defaultDueTime,
      startOfWeek: next.startOfWeek,
      completedBehavior: next.completedBehavior,
      hapticFeedback: next.hapticFeedback,
      notificationsEnabled: next.notificationsEnabled
    };
    await db.meta.put({ key: 'settings', value });
    set(updates);
  }
}));
