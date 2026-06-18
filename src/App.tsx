import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import styles from './App.module.css';
import { BottomNav } from './components/layout/BottomNav';
import { AddTaskSheet } from './screens/AddTaskSheet';
import { CalendarScreen } from './screens/CalendarScreen';
import { ListManagerScreen } from './screens/ListManagerScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ProgressScreen } from './screens/ProgressScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { TaskDetailScreen } from './screens/TaskDetailScreen';
import { TaskListScreen } from './screens/TaskListScreen';
import { useSettingsStore } from './store/settingsStore';
import { useTaskStore } from './store/taskStore';
import { useUIStore } from './store/uiStore';

export default function App() {
  const hydrateTasks = useTaskStore((state) => state.hydrate);
  const hydrateSettings = useSettingsStore((state) => state.hydrate);
  const isAddSheetOpen = useUIStore((state) => state.isAddSheetOpen);
  const closeAddSheet = useUIStore((state) => state.closeAddSheet);

  useEffect(() => {
    hydrateTasks();
    hydrateSettings();
  }, [hydrateSettings, hydrateTasks]);

  return (
    <div className={styles.app}>
      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<TaskListScreen />} />
          <Route path="/task/:id" element={<TaskDetailScreen />} />
          <Route path="/lists" element={<ListManagerScreen />} />
          <Route path="/calendar" element={<CalendarScreen />} />
          <Route path="/progress" element={<ProgressScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/onboarding" element={<OnboardingScreen />} />
          <Route path="/add" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <BottomNav />
      <AnimatePresence>{isAddSheetOpen && <AddTaskSheet onClose={closeAddSheet} />}</AnimatePresence>
    </div>
  );
}
