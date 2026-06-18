import {
  addDays,
  endOfDay,
  format,
  isAfter,
  isBefore,
  isSameDay,
  isSameYear,
  isToday,
  isTomorrow,
  parseISO,
  startOfDay
} from 'date-fns';

export function reviveDate(value?: Date | string) {
  if (!value) return undefined;
  return value instanceof Date ? value : parseISO(value);
}

export function isOverdue(date?: Date, completed = false) {
  return Boolean(date && !completed && isBefore(date, startOfDay(new Date())));
}

export function isUpcoming(date?: Date) {
  return Boolean(date && isAfter(date, endOfDay(new Date())));
}

export function formatDateChip(date?: Date) {
  if (!date) return '';
  if (isToday(date)) return 'today';
  if (isTomorrow(date)) return 'tomorrow';
  const daysAway = Math.ceil((startOfDay(date).getTime() - startOfDay(new Date()).getTime()) / 86400000);
  if (daysAway > 1 && daysAway < 7) return format(date, 'eee').toLowerCase();
  if (isSameYear(date, new Date())) return format(date, 'MMM d').toLowerCase();
  return format(date, "MMM d ''yy").toLowerCase();
}

export function tomorrow() {
  return addDays(startOfDay(new Date()), 1);
}

export function dateKey(date: Date) {
  return format(date, 'yyyy-MM-dd');
}

export function sameDay(a?: Date, b = new Date()) {
  return Boolean(a && isSameDay(a, b));
}
