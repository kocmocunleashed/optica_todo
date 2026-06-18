import { isBefore, startOfDay } from 'date-fns';
import styles from './DateChip.module.css';
import { formatDateChip } from '../../utils/dateHelpers';

export function DateChip({ date }: { date?: Date }) {
  if (!date) return null;
  const overdue = isBefore(date, startOfDay(new Date()));
  return <span className={`${styles.chip} ${overdue ? styles.overdue : ''}`}>{formatDateChip(date)}</span>;
}
