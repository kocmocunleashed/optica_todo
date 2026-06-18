import styles from './TaskContextMenu.module.css';

interface Props {
  onDelete: () => void;
  onDuplicate: () => void;
  onPriority: () => void;
  confirmDelete?: boolean;
}

export function TaskContextMenu({ onDelete, onDuplicate, onPriority, confirmDelete = false }: Props) {
  return (
    <div className={styles.menu} role="menu">
      {!confirmDelete && (
        <>
          <button className={styles.item} type="button" onClick={onDuplicate}>
            duplicate
          </button>
          <button className={styles.item} type="button" onClick={onPriority}>
            priority
          </button>
        </>
      )}
      <button className={styles.item} type="button" onClick={onDelete}>
        {confirmDelete ? 'delete this task' : 'delete'}
      </button>
    </div>
  );
}
