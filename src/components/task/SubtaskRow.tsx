import styles from './SubtaskRow.module.css';
import { SketchCheckbox } from '../sketch/SketchCheckbox';
import type { Subtask } from '../../types';

export function SubtaskRow({ subtask, onToggle }: { subtask: Subtask; onToggle: () => void }) {
  return (
    <div className={styles.row}>
      <SketchCheckbox checked={subtask.completed} onChange={onToggle} label={`mark ${subtask.text}`} />
      <span className={styles.text}>{subtask.text}</span>
    </div>
  );
}
