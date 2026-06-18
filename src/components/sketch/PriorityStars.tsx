import styles from './PriorityStars.module.css';
import { starPath } from '../../utils/sketchPaths';

interface Props {
  value: 0 | 1 | 2 | 3;
  onChange?: (value: 0 | 1 | 2 | 3) => void;
}

export function PriorityStars({ value, onChange }: Props) {
  return (
    <button
      className={styles.stars}
      type="button"
      aria-label={`priority ${value}`}
      onClick={(event) => {
        event.stopPropagation();
        onChange?.((((value + 1) % 4) as 0 | 1 | 2 | 3));
      }}
    >
      {[1, 2, 3].map((star) => (
        <svg key={star} width="19" height="19" viewBox="0 0 20 20" aria-hidden="true">
          <path className={`${styles.star} ${star <= value ? styles.filled : ''}`} d={starPath(20)} />
        </svg>
      ))}
    </button>
  );
}
