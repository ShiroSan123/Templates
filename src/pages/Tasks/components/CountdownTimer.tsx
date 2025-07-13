import React, { useEffect, useState } from 'react';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

interface Props { dueDate?: string; 
  darkMode: boolean;  // Add this line
}

export const CountdownTimer: React.FC<Props> = ({ dueDate }) => {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  if (!dueDate) return <span className="text-sm text-gray-400">Без срока</span>;

  const diffMs = dayjs(dueDate).diff(now);
  if (diffMs <= 0) return <span className="text-sm text-red-600">Просрочено</span>;

  const d = dayjs.duration(diffMs);
  return (
    <span className="text-sm text-green-600">⏳ {`${d.days()}д ${d.hours()}ч ${d.minutes()}м`}</span>
  );
};