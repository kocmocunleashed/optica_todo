import type { CSSProperties } from 'react';
import styles from './InkSplash.module.css';

const offsets = [
  ['-18px', '-16px'],
  ['16px', '-18px'],
  ['25px', '2px'],
  ['13px', '18px'],
  ['-12px', '20px'],
  ['-24px', '4px'],
  ['4px', '-25px']
];

export function InkSplash({ active }: { active: boolean }) {
  if (!active) return null;
  return (
    <span className={styles.splash} aria-hidden="true">
      {offsets.map(([x, y], index) => (
        <span key={`${x}-${y}`} className={styles.dot} style={{ '--x': x, '--y': y, animationDelay: `${index * 20}ms` } as CSSProperties} />
      ))}
    </span>
  );
}
