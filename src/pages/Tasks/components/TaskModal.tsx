import React, { useCallback, useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { PriorityBadge } from './PriorityBadge';
import {
  FullTask,
} from '../../../shared/types';
import { 
	ChecklistItem,
  Comment,
  RichDescription, 
} from '@/shared/types/rich';
import { useTasks } from '@/shared/context/TasksContext';

interface Props {
  task: FullTask;
  userMap: Record<string, { name: string }>;
  userId: string;
  onAccept: () => void;
  onReject: () => void;
  onComplete: () => void;
  onClose: () => void;
  darkMode: boolean;
}

/**
 * Task modal with inline checklist support.
 *  • Чек‑лист рендерится из состояния checklistItems, а не напрямую из task.description;
 *  • Поддерживаются JSON‑формат и «плоская» запись: `[ ] пункт 1; [x] пункт 2; …`;
 *  • Изменения чек‑листа сохраняются через TasksContext.
 */
export const TaskModal: React.FC<Props> = React.memo(
  ({
    task,
    userMap,
    userId,
    onAccept,
    onReject,
    onComplete,
    onClose,
    darkMode,
  }) => {
    /** LOCAL STATE */
    const [descriptionText, setDescriptionText] = useState('');
    const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
    const [comments, setComments] = useState<Comment[]>([]);
    const [newComment, setNewComment] = useState('');
		const [saving, setSaving] = useState(false);

    const { updateTaskDescription } = useTasks();

    /** PARSE DESCRIPTION ONCE PER TASK */
    useEffect(() => {
      if (!task.description) {
        setDescriptionText('');
        setChecklistItems([]);
        setComments([]);
        return;
      }

      // 1) Попытка JSON
      try {
        const parsed = JSON.parse(task.description) as RichDescription;

        setDescriptionText(parsed.description ?? '');
        setChecklistItems(parsed.checklist ?? []);
        setComments(parsed.comments ?? []);
        return;
      } catch {
        /* not JSON – fallback to plain text */
      }

      /**
       * 2) Markdown / плоский чек‑лист.
       *    Поддерживаются как переводы строк, так и разделитель «; » между пунктами.
       *    Пример: "[ ] item 1; [x] item 2; [ ] item 3".
       */
      const checklistRegex = /\[( |x|X)\]\s+([^;\n]+?)(?=\s*(?:;|\n|$))/g;
      const markdownChecklist: ChecklistItem[] = [];
      let match: RegExpExecArray | null;
      while ((match = checklistRegex.exec(task.description))) {
        markdownChecklist.push({
          text: match[2].trim(),
          completed: /x/i.test(match[1]),
        });
      }

      if (markdownChecklist.length > 0) {
        setChecklistItems(markdownChecklist);

        // удаляем чек‑лист из описания, лишние «;» и пробелы
        const cleaned = task.description
          .replace(checklistRegex, '')
          .replace(/;+/g, '')
          .trim();
        setDescriptionText(cleaned);
      } else {
        // plain text без чек‑листа
        setDescriptionText(task.description);
        setChecklistItems([]);
      }
    }, [task.description]);

    /** SAVE CHECKLIST TO DB WHENEVER IT CHANGES */
    useEffect(() => {
      const descriptionToSave: RichDescription = {
        description: descriptionText,
        checklist: checklistItems,
        comments,
      };

      updateTaskDescription(task.id, JSON.stringify(descriptionToSave));
    }, [checklistItems, comments, descriptionText, task.id, updateTaskDescription]);

    /** HELPERS */
    const formatDate = (date?: string) =>
      date ? dayjs(date).format('DD.MM.YYYY HH:mm') : 'Не указано';

    const isOverdue = useMemo(
      () =>
        task.due_date
          ? dayjs(task.due_date).isBefore(dayjs()) && task.status !== 'completed'
          : false,
      [task.due_date, task.status]
    );

    /** HANDLERS */
    const toggleChecklistItem = useCallback(
      (index: number) => {
        if (task.status !== 'active') return;

        setChecklistItems((prev) => {
          const updated = [...prev];
          updated[index] = {
            ...updated[index],
            completed: !updated[index].completed,
          };
          return updated;
        });
      },
      [task.status]
    );

    const addComment = useCallback(async () => {
      if (!newComment.trim()) return;
			setSaving(true);

      const comment: Comment = {
        user: userMap[userId]?.name || 'Вы',
        text: newComment.trim(),
        date: new Date().toISOString(),
      };

      const newComments = [...comments, comment];
	    setComments(newComments);
      setNewComment('');
   		await updateTaskDescription(
				task.id,	
				JSON.stringify({ description: descriptionText, checklist: checklistItems, comments: newComments })
    	);

			setSaving(false);
		}, [newComment, userId, userMap, comments, descriptionText, checklistItems, task.id, updateTaskDescription]);

    /** RENDER */
    return (
      <div
        className={`fixed inset-0 flex items-center justify-center ${
          darkMode ? 'bg-black/40' : 'bg-black/30'
        } backdrop-blur-sm p-4 z-50`}
      >
        <div
          className={`rounded-xl shadow-xl max-w-md w-full p-6 space-y-6 max-h-[80vh] overflow-hidden flex flex-col ${
            darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'
          }`}
        >
          {/* HEADER */}
          <header className="flex justify-between items-start">
            <div className="flex items-center gap-2">
              <PriorityBadge priority={task.priority} darkMode={darkMode} />
              <h2 className="text-xl font-bold">{task.title}</h2>
            </div>
            <button
              onClick={onClose}
              className={`p-1 rounded-full ${
                darkMode
                  ? 'hover:bg-gray-700 text-gray-300'
                  : 'hover:bg-gray-200 text-gray-600'
              }`}
            >
              ✕
            </button>
          </header>

          {/* CONTENT */}
          <div className="flex-grow overflow-y-auto pr-2 space-y-6">
            {/* Описание */}
            {descriptionText && (
              <section>
                <h3 className="font-medium mb-1">Описание:</h3>
                <p
                  className={`whitespace-pre-line ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}
                >
                  {descriptionText}
                </p>
              </section>
            )}

            {/* Чек‑лист */}
            {checklistItems.length > 0 && (
              <section>
                <h3 className="font-medium mb-1">Чек‑лист:</h3>
                <ul className="space-y-1">
                  {checklistItems.map((item, idx) => (
                    <li
                      key={idx}
                      role="checkbox"
                      aria-checked={item.completed}
                      onClick={() => toggleChecklistItem(idx)}
                      className={`cursor-pointer select-none transition-colors duration-75 px-1 rounded-md ${
                        item.completed ? 'line-through opacity-70' : ''
                      } ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-200'}`}
                    >
                      {item.completed ? '✓' : '○'} {item.text}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Комментарии */}
            <section>
              <h3 className="font-medium mb-2">Комментарии:</h3>
              {comments.length > 0 ? (
                <div className="space-y-3">
                  {comments.map((comment, index) => (
                    <div
                      key={index}
                      className={`p-3 rounded-lg ${
                        darkMode ? 'bg-gray-700' : 'bg-gray-100'
                      }`}
                    >
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{comment.user}</span>
                        <span className="opacity-70">{formatDate(comment.date)}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400">Комментариев пока нет</p>
              )}

              {/* New comment */}
              <div className="mt-4">
                <textarea
                  placeholder="Добавить комментарий..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className={`w-full p-2 border rounded-md ${
                    darkMode ? 'bg-gray-700 border-gray-600' : 'border-gray-300'
                  }`}
                  rows={2}
                />
                <button
                  onClick={addComment}
                  disabled={!newComment.trim() || saving}
                  className={`mt-2 px-3 py-1 rounded-md ${
                    darkMode
                      ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900'
                      : 'bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300'
                  } text-white`}
                >
                  {saving ? 'Сохранение…' : 'Отправить'}
                </button>
              </div>
            </section>

            {/* META */}
            <section className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className={`font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Статус:
                </span>
                <span className="ml-2 capitalize">{task.status}</span>
              </div>

              <div>
                <span className={`font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  Создана:
                </span>
                <span className="ml-2">{formatDate(task.created_at)}</span>
              </div>

              {task.assigned_to && (
                <div>
                  <span className={`font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    {task.assigned_to === userId ? 'Назначена вам' : 'Исполнитель'}:
                  </span>
                  <span className="ml-2">
                    {userMap[task.assigned_to]?.name || 'Неизвестный пользователь'}
                  </span>
                </div>
              )}

              {task.due_date && (
                <div>
                  <span className={`font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Срок выполнения:
                  </span>
                  <span className={`ml-2 ${isOverdue ? 'text-red-500' : ''}`}>
                    {formatDate(task.due_date)}
                    {isOverdue && ' (просрочено)'}
                  </span>
                </div>
              )}

              {task.date_completed && task.status === 'completed' && (
                <div className="col-span-2">
                  <span className={`font-medium ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    Завершена:
                  </span>
                  <span className="ml-2">{formatDate(task.date_completed)}</span>
                </div>
              )}
            </section>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-700">
            {task.status === 'incoming' && !task.assigned_to && (
              <>
                <button
                  onClick={onReject}
                  className={`px-4 py-2 border rounded-md ${
                    darkMode
                      ? 'border-red-400 text-red-400 hover:bg-gray-700'
                      : 'border-red-500 text-red-500 hover:bg-red-50'
                  }`}
                >
                  Отклонить
                </button>
                <button
                  onClick={onAccept}
                  className={`px-4 py-2 rounded-md ${
                    darkMode
                      ? 'bg-blue-500 hover:bg-blue-600 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  Принять
                </button>
              </>
            )}

            {task.status === 'active' && task.assigned_to === userId && (
              <button
                onClick={onComplete}
                className={`px-4 py-2 rounded-md ${
                  darkMode
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                Завершить
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }
);

TaskModal.displayName = 'TaskModal';
