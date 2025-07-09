import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

/** Преобразовать «ДД.ММ.ГГГГ» в Date. */
export const parseRuDate = (ddmmyyyy: string) => {
  const [day, month, year] = ddmmyyyy.split('.').map(Number);
  return dayjs()
    .set('date', day)
    .set('month', month - 1)
    .set('year', year)
    .toDate();
};

/** Форматировать дату в «ДД.ММ.ГГГГ». */
export const formatRuDate = (iso: string | Date) => dayjs(iso).format('DD.MM.YYYY');

/** Сколько дней прошло между получением и завершением задачи. */
export const getCompletionTime = (received?: string, completed?: string): string => {
  if (!received || !completed) return 'Нет данных';
  const start = parseRuDate(received);
  const end = parseRuDate(completed);
  const diff = Math.ceil(dayjs(end).diff(start, 'day', true));

  const lastDigit = diff % 10;
  const lastTwo = diff % 100;
  const word =
    lastTwo >= 11 && lastTwo <= 19
      ? 'дней'
      : lastDigit === 1
      ? 'день'
      : lastDigit >= 2 && lastDigit <= 4
      ? 'дня'
      : 'дней';

  return `Выполнено за ${diff} ${word}`;
};