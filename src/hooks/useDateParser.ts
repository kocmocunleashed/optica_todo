import { addDays, nextMonday, startOfDay } from 'date-fns';

export function parseNaturalDate(text: string): Date | undefined {
  const lowered = text.toLowerCase();
  const today = startOfDay(new Date());
  if (/\btoday\b/.test(lowered)) return today;
  if (/\btomorrow\b/.test(lowered)) return addDays(today, 1);
  if (/\bnext monday\b/.test(lowered)) return nextMonday(today);
  return undefined;
}

export function cleanParsedDateText(text: string) {
  return text.replace(/\b(today|tomorrow|next monday)\b/gi, '').replace(/\s+/g, ' ').trim();
}
