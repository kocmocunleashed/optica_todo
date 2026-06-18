import { motion } from 'framer-motion';
import type { PropsWithChildren } from 'react';
import styles from './BottomSheet.module.css';

interface Props {
  onClose: () => void;
}

export function BottomSheet({ children, onClose }: PropsWithChildren<Props>) {
  return (
    <motion.section
      className={styles.sheet}
      initial={{ y: '100%' }}
      animate={{ y: 0 }}
      exit={{ y: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 240 }}
      onDragEnd={(_, info) => {
        if (info.offset.y > 130) onClose();
      }}
      aria-label="add task sheet"
    >
      <div className={styles.handle} aria-hidden="true" />
      {children}
    </motion.section>
  );
}
