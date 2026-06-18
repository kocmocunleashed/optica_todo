import { Plus } from 'lucide-react';
import styles from './CategoryTabs.module.css';
import { useTaskStore } from '../../store/taskStore';

export function CategoryTabs() {
  const lists = useTaskStore((state) => state.lists);
  const activeListId = useTaskStore((state) => state.activeListId);
  const setActiveList = useTaskStore((state) => state.setActiveList);
  const addList = useTaskStore((state) => state.addList);
  const tabs = [{ id: 'all', name: 'all', taskCount: lists.reduce((sum, list) => sum + list.taskCount, 0) }, ...lists];
  return (
    <nav className={styles.tabs} aria-label="lists">
      {tabs.map((list) => (
        <button
          key={list.id}
          className={`${styles.tab} ${activeListId === list.id ? styles.active : ''}`}
          type="button"
          aria-label={`${list.name} list`}
          onClick={() => setActiveList(list.id)}
        >
          {list.name} {list.taskCount ? list.taskCount : ''}
        </button>
      ))}
      <button className={styles.tab} type="button" aria-label="add list" onClick={() => addList({ name: 'new list', icon: 'BookOpen', color: 'var(--ink-gold-soft)', taskCount: 0 })}>
        <Plus size={17} strokeWidth={1.5} />
      </button>
    </nav>
  );
}
