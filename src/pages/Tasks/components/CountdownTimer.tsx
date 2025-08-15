import React, { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';

type Props = {
  dueDate?: string;
  startDate?: string;  // для completed
  endDate?: string;    // для completed
  status?: string;     // 'active' | 'incoming' | 'completed' | ...
  darkMode?: boolean;
  warnThresholdDays?: number;
};

export const CountdownTimer: React.FC<Props> = ({
  dueDate,
  startDate,
  endDate,
  status,
  darkMode = false,
  warnThresholdDays = 2,
}) => {
  // тик раз в минуту
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(n => n + 1), 60_000);
    return () => clearInterval(id);
  }, []);

  const view = useMemo(() => {
    // --- завершённые ---
    if (status && (status === 'completed' || status === 'completedLate')) {
      if (!startDate || !endDate) {
        return { text: '—', tone: darkMode ? 'text-gray-300' : 'text-gray-600', title: undefined };
      }
      const s = dayjs(startDate), e = dayjs(endDate);
      if (!s.isValid() || !e.isValid() || e.isBefore(s)) {
        return { text: '—', tone: darkMode ? 'text-gray-300' : 'text-gray-600', title: undefined };
      }
      const diffDays = Math.max(0, Math.ceil(e.diff(s, 'day', true)));
      const text =
        diffDays === 0 ? 'В тот же день'
        : diffDays === 1 ? 'Выполнено за 1 день'
        : `Выполнено за ${diffDays} дней`;
      return {
        text,
        tone: darkMode ? 'text-green-300' : 'text-green-700',
        title: `Начато: ${s.format('DD.MM.YYYY HH:mm')} • Завершено: ${e.format('DD.MM.YYYY HH:mm')}`,
      };
    }

    // --- активные/входящие ---
    if (!dueDate) {
      return { text: 'Без срока', tone: darkMode ? 'text-gray-300' : 'text-gray-600', title: undefined };
    }
    const now = dayjs(), due = dayjs(dueDate);
    if (!due.isValid()) {
      return { text: '—', tone: darkMode ? 'text-gray-300' : 'text-gray-600', title: undefined };
    }

    const sameDay = now.isSame(due, 'day');
    const diffDaysFloat = due.diff(now, 'day', true);

    if (diffDaysFloat < 0) {
      const overdueDays = Math.max(1, Math.ceil(-diffDaysFloat));
      return {
        text: `Просрочено на ${overdueDays} дн.`,
        tone: darkMode ? 'text-red-300' : 'text-red-600',
        title: `Дедлайн: ${due.format('DD.MM.YYYY HH:mm')}`,
      };
    }

    const daysLeft = Math.max(0, Math.ceil(diffDaysFloat));
    const text = sameDay ? 'Сегодня' : daysLeft === 1 ? 'Завтра' : `Осталось ${daysLeft} дн.`;
    const isSoon = sameDay || daysLeft <= warnThresholdDays;
    const tone = isSoon ? (darkMode ? 'text-yellow-300' : 'text-yellow-700')
                        : (darkMode ? 'text-gray-200' : 'text-gray-700');

    return { text, tone, title: `Дедлайн: ${due.format('DD.MM.YYYY HH:mm')}` };
  }, [status, dueDate, startDate, endDate, darkMode, warnThresholdDays]);

  return (
    <span className={`text-sm font-medium ${view.tone}`} title={view.title}>
      {view.text}
    </span>
  );
};

CountdownTimer.displayName = 'CountdownTimer';