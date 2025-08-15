import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import { Trash2 } from 'lucide-react';

import { PriorityBadge } from './PriorityBadge';
import { CountdownTimer } from './CountdownTimer';
import { getCompletionTime } from '../utils/date';
import { useAuth } from '@/shared/context/AuthContext';
import { useAppContext } from '@/app/AppContext';
import { TaskCardProps } from '../../../shared/types';
import { ChecklistItem, RichDescription } from '../../../shared/types/rich';
import { cardBg, subtleText } from '@/data/theme';

/**
 * Разбираем task.description и возвращаем plain‑text и чек‑лист.
 * Поддерживает JSON‑формат и «плоскую» строку: `[ ] item 1; [x] item 2`.
 */
const parseDescription = (
  raw: string | null,
): { text: string; checklist: ChecklistItem[] } => {
  if (!raw) return { text: '', checklist: [] };

  // 1) JSON RichDescription
  try {
    const parsed = JSON.parse(raw) as RichDescription;
    return {
      text: parsed.description ?? '',
      checklist: parsed.checklist ?? [],
    };
  } catch {
    /* not JSON */
  }

  // 2) Плоский чек‑лист + plain text
  const checklistRegex = /\[( |x|X)\]\s+([^;\n]+?)(?=\s*(?:;|\n|$))/g;
  const checklist: ChecklistItem[] = [];
  let match: RegExpExecArray | null;
  while ((match = checklistRegex.exec(raw))) {
    checklist.push({ text: match[2].trim(), completed: /x/i.test(match[1]) });
  }
  const text = raw.replace(checklistRegex, '').replace(/;+/g, '').trim();
  return { text, checklist };
};

/**
 * Карточка задачи. Показывает заголовок, приоритет, первые 3 пункта чек‑листа и счётчик
 * выполненных / общих пунктов. Plain‑text описание обрезается до 100 символов.
 */
export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  authorName,
  assigneeName,
  onClick,
  onDelete,
  mode = 'list',
  onDragStart,
  onDragEnd,
  draggable = true,
  className = '',
}) => {
  const { user } = useAuth();
  const { settings } = useAppContext();
  const dark = settings.darkMode;
  const [isDragging, setIsDragging] = useState(false);

  /* ---------- PARSE DESCRIPTION ONCE ---------- */
  const { text: plainText, checklist } = useMemo(
    () => parseDescription(task.description),
    [task.description],
  );
  const completedCount = checklist.filter((c) => c.completed).length;

  /* -------------------------------- STYLES -------------------------------- */
  const statusStyles: Record<string, string> = {
    completedLate: dark
      ? 'border-orange-600 bg-orange-900/30'
      : 'border-orange-300 bg-orange-50',
    completed: dark
      ? 'border-green-600 bg-green-900/30'
      : 'border-green-300 bg-green-50',
    rejected: dark
      ? 'border-red-600 bg-red-900/30'
      : 'border-red-300 bg-red-50',
    incoming: dark
      ? 'border-purple-600 bg-purple-900/30'
      : 'border-purple-300 bg-purple-50',
    active: dark
      ? 'border-blue-600 bg-blue-900/30'
      : 'border-blue-300 bg-blue-50',
    assigned: dark
      ? 'border-blue-600 bg-blue-900/30'
      : 'border-blue-300 bg-blue-50',
  };

  const modePreset = {
    column: { base: 'p-3', shadow: dark ? 'hover:shadow-lg' : 'hover:shadow' },
    grid: { base: 'p-4 w-64', shadow: dark ? 'hover:shadow-lg' : 'hover:shadow-md' },
    list: { base: 'p-4 w-full', shadow: dark ? 'hover:shadow-lg' : 'hover:shadow-md' },
  }[mode];

  const containerClasses = clsx(
    'transition-all duration-200 rounded-lg border cursor-pointer bg-gray-800/60 border-gray-700',
    modePreset.base,
    modePreset.shadow,
    statusStyles[task.status] ?? (dark ? 'border-gray-600' : 'border-gray-200'),
    isDragging && 'border-blue-500 bg-blue-50',
    cardBg(dark),
    dark ? 'text-gray-100' : 'text-gray-800',
    className,
  );

  /* ------------------------------- HANDLERS ------------------------------- */
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    if (!draggable) return;
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    onDragStart?.(e);
  };

  const handleDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    setIsDragging(false);
    onDragEnd?.(e);
  };

  /* -------------------------------- RENDER -------------------------------- */
  return (
    <div
      onClick={onClick}
      className={containerClasses}
      draggable={draggable}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={(e) => e.preventDefault()}
    >
      {/* ---------- HEADER ---------- */}
      <div className="flex justify-between items-start gap-2">
        <h3
          className={clsx(
            'flex-1 font-medium line-clamp-1 break-all',
            dark ? 'text-white' : 'text-gray-800',
          )}
        >
          {task.title}
        </h3>

        <div className="flex items-center gap-2 shrink-0">
          {/* Счётчик чек‑листа */}
          {checklist.length > 0 && (
            <span className={clsx('text-xs font-semibold', subtleText(dark))}>
              {completedCount}/{checklist.length}
            </span>
          )}

          {/* Приоритет */}
          <PriorityBadge priority={task.priority || 'medium'} darkMode={dark} />

          {/* Удаление (только CTO) */}
          {user?.role === 'cto' && (
            <button
              title="Удалить задачу"
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className={clsx(
                'p-1 rounded transition-colors',
                dark ? 'text-red-400 hover:bg-red-900/50' : 'text-red-600 hover:bg-red-100',
              )}
            >
              <Trash2 size={16} />
            </button>
          )}
        </div>
      </div>

      {/* ---------- CHECKLIST PREVIEW ---------- */}
      {checklist.length > 0 && (
        <ul className="mt-1 list-disc pl-4 space-y-0.5 text-sm">
          {checklist.slice(0, 2).map((item, idx) => (
            <li
              key={idx}
              className={clsx(item.completed && 'line-through opacity-70')}
            >
              {item.text}
            </li>
          ))}
          {checklist.length > 2 && (
            <li className={subtleText(dark)}>…и ещё {checklist.length - 2}</li>
          )}
        </ul>
      )}

      {/* ---------- PLAIN DESCRIPTION ---------- */}
      {plainText && (
        <p className={clsx('mt-1 text-sm', dark ? 'text-gray-300' : 'text-gray-600')}>
          {plainText.length > 100 ? `${plainText.slice(0, 100)}…` : plainText}
        </p>
      )}

      {/* ---------- FOOTER ---------- */}
      <div className="mt-3 flex justify-between items-center">
        <div className="flex items-center gap-2 flex-wrap text-sm">
          <span className={subtleText(dark)}>{authorName}</span>
          {assigneeName && <span className={subtleText(dark)}>→ {assigneeName}</span>}
        </div>

        {['completed', 'completedLate'].includes(task.status) ? (
					<CountdownTimer
						status={task.status}
						startDate={task.date_received ?? task.created_at}
						endDate={task.date_completed}
						darkMode={dark}
					/>
				) : (
					<CountdownTimer
						status={task.status}
						dueDate={task.due_date ?? undefined}
						darkMode={dark}
					/>
				)}
      </div>
    </div>
  );
};

TaskCard.displayName = 'TaskCard';