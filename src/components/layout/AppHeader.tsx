import { format } from 'date-fns';
import { Search, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './AppHeader.module.css';
import { useUIStore } from '../../store/uiStore';

export function AppHeader({ title = 'my lists' }: { title?: string }) {
  const setSearchOpen = useUIStore((state) => state.setSearchOpen);
  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          <span className={styles.date}>{format(new Date(), 'eeee, MMMM d').toLowerCase()}</span>
        </div>
        <div className={styles.actions}>
          <Link className={styles.icon} to="/settings" aria-label="settings">
            <Settings size={21} strokeWidth={1.5} />
          </Link>
          <button className={styles.icon} type="button" aria-label="search" onClick={() => setSearchOpen(true)}>
            <Search size={21} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </header>
  );
}
