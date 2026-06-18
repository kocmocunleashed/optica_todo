import styles from './StrikethroughText.module.css';

interface Props {
  children: string;
  complete: boolean;
}

export function StrikethroughText({ children, complete }: Props) {
  return (
    <span className={styles.wrap}>
      <span className={`${styles.text} ${complete ? styles.done : ''}`}>{children}</span>
      <svg className={styles.line} viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
        <path
          className={styles.path}
          d="M1 7 C24 3 38 9 56 6 C72 3 85 8 99 5"
          pathLength={1}
          style={{ strokeDasharray: 1, strokeDashoffset: complete ? 0 : 1, opacity: complete ? 1 : 0 }}
        />
      </svg>
    </span>
  );
}
