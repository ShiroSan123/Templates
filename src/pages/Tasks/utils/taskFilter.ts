import dayjs from 'dayjs';
import { FullTask } from '../../../shared/types';
import { parseRuDate } from './date';

export type TimeFilter = 'all' | 'today' | 'week' | 'month';

export const isWithinTimeFilter = (task: FullTask, filter: TimeFilter): boolean => {
  if (filter === 'all') return true;
  if (!task.date_received) return false;

  const created = parseRuDate(task.date_received);
  const today = dayjs();

  switch (filter) {
    case 'today':
      return dayjs(created).isSame(today, 'day');
    case 'week':
      return dayjs(created).isSame(today, 'week');
    case 'month':
      return dayjs(created).isSame(today, 'month');
    default:
      return true;
  }
};