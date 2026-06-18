import styles from './SketchCheckbox.module.css';
import { checkboxPath, checkPath } from '../../utils/sketchPaths';

interface SketchCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  size?: number;
  priority?: 0 | 1 | 2 | 3;
  label?: string;
}

export function SketchCheckbox({ checked, onChange, size = 22, priority = 0, label = 'mark done' }: SketchCheckboxProps) {
  return (
    <button
      className={styles.button}
      type="button"
      aria-label={label}
      aria-checked={checked}
      role="checkbox"
      onClick={(event) => {
        event.stopPropagation();
        onChange(!checked);
      }}
    >
      <svg className={styles.svg} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <path className={`${styles.box} ${priority > 1 ? styles.priority : ''}`} d={checkboxPath(size)} />
        <path
          className={styles.check}
          d={checkPath(size)}
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: checked ? 0 : 1, opacity: checked ? 1 : 0 }}
        />
      </svg>
    </button>
  );
}
