import { Plus, Trash2 } from 'lucide-react';
import styles from './Screen.module.css';
import { SketchButton } from '../components/sketch/SketchButton';
import { useTaskStore } from '../store/taskStore';

export function ListManagerScreen() {
  const lists = useTaskStore((state) => state.lists);
  const addList = useTaskStore((state) => state.addList);
  const updateList = useTaskStore((state) => state.updateList);
  const deleteList = useTaskStore((state) => state.deleteList);
  return (
    <section className={styles.screen}>
      <h1 className={styles.title}>lists</h1>
      <div className={styles.panel}>
        {lists.map((list) => (
          <div className={styles.row} key={list.id}>
            <input className={styles.field} value={list.name} onChange={(event) => updateList(list.id, { name: event.target.value.toLowerCase() })} aria-label={`${list.name} name`} />
            <button className={styles.iconButton} type="button" aria-label={`delete ${list.name}`} onClick={() => deleteList(list.id)}>
              <Trash2 size={18} strokeWidth={1.5} />
            </button>
          </div>
        ))}
      </div>
      <SketchButton onClick={() => addList({ name: 'new list', icon: 'BookOpen', color: 'var(--ink-gold-soft)', taskCount: 0 })}>
        <Plus size={16} strokeWidth={1.5} /> add list
      </SketchButton>
    </section>
  );
}
