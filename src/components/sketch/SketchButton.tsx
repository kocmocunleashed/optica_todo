import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import styles from './SketchButton.module.css';

export function SketchButton({ children, ...props }: PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>) {
  return (
    <button className={styles.button} type="button" {...props}>
      {children}
    </button>
  );
}
