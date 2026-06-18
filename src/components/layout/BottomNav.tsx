import { BarChart3, CalendarDays, ListTodo, Plus, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import styles from './BottomNav.module.css';
import { useUIStore } from '../../store/uiStore';

export function BottomNav() {
  const openAddSheet = useUIStore((state) => state.openAddSheet);
  const item = ({ isActive }: { isActive: boolean }) => `${styles.link} ${isActive ? styles.active : ''}`;
  return (
    <nav className={styles.nav} aria-label="primary">
      <NavLink className={item} to="/" aria-label="tasks">
        <ListTodo size={22} strokeWidth={1.5} />
      </NavLink>
      <NavLink className={item} to="/calendar" aria-label="calendar">
        <CalendarDays size={22} strokeWidth={1.5} />
      </NavLink>
      <button className={styles.fab} type="button" aria-label="add task" onClick={() => openAddSheet()}>
        <Plus size={28} strokeWidth={1.5} />
      </button>
      <NavLink className={item} to="/progress" aria-label="stats">
        <BarChart3 size={22} strokeWidth={1.5} />
      </NavLink>
      <NavLink className={item} to="/settings" aria-label="settings">
        <Settings size={22} strokeWidth={1.5} />
      </NavLink>
    </nav>
  );
}
