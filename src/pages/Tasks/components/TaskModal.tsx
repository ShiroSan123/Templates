import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dayjs from 'dayjs';
import { PriorityBadge } from './PriorityBadge';
import { FullTask } from '../../../shared/types';
import { ChecklistItem, Comment, RichDescription } from '@/shared/types/rich';
import { useTasks } from '@/shared/context/TasksContext';

/** Нормализованные типы контекстов/ролей */
type ContextScope =
  | 'my-current'        // Мои текущие задачи
  | 'incoming'          // Входящие
  | 'assigned-by-me'    // Назначенные мной
  | 'completed'         // Завершённые
  | 'other';

type TaskListType =
  | 'myCurrent'
  | 'incoming'
  | 'assignedByMe'
  | 'completed'
  | 'other';

interface Props {
  task: FullTask;
  userMap: Record<string, { name: string }>;
  userId: string;

  onAccept: () => void;
  onReject: () => void;
  onComplete: () => void;
  onClose: () => void;
  darkMode: boolean;

  /** СТАРАЯ схема пропсов (поддерживается): */
  contextScope?: ContextScope;
  isCTO?: boolean;

  /** НОВАЯ схема пропсов (поддерживается): */
  userRole?: 'cto' | 'user';
  taskListType?: TaskListType;
}

/** Простой локальный хук дебаунса с возможностью flush() */
const useDebounced = (fn: () => void, delay = 500) => {
  const t = useRef<number | null>(null);
  const saved = useRef(fn);
  useEffect(() => { saved.current = fn; }, [fn]);

  const run = useCallback(() => {
    if (t.current) window.clearTimeout(t.current);
    t.current = window.setTimeout(() => saved.current(), delay);
  }, [delay]);

  const flush = useCallback(() => {
    if (t.current) {
      window.clearTimeout(t.current);
      t.current = null;
    }
    saved.current();
  }, []);

  useEffect(() => () => { if (t.current) window.clearTimeout(t.current); }, []);
  return { run, flush };
};

/** Мэппинг новой схемы taskListType -> старый contextScope */
const mapListTypeToScope = (t?: TaskListType): ContextScope => {
  switch (t) {
    case 'myCurrent': return 'my-current';
    case 'incoming': return 'incoming';
    case 'assignedByMe': return 'assigned-by-me';
    case 'completed': return 'completed';
    case 'other': return 'other';
    default: return 'other';
  }
};

export const TaskModal: React.FC<Props> = React.memo((props) => {
  const {
    task, userMap, userId,
    onAccept, onReject, onComplete, onClose,
    darkMode,

    // старая схема
    contextScope,
    isCTO,

    // новая схема
    userRole,
    taskListType,
  } = props;

  const { updateTaskDescription } = useTasks();

	const { tasks, addAttachments, deleteAttachment, getAttachmentUrl, listFilesForTask } = useTasks();

  const [uploading, setUploading] = useState(false);
  const [files, setFiles] = useState<{ name: string; path: string; size?: number }[]>(
		(task.attachments as any) ?? []
	);

	const liveTask = useMemo(
		() => tasks.find(t => t.id === task.id) ?? task,
		[tasks, task.id, task]
	);

	useEffect(() => {
		setFiles((liveTask.attachments as any) ?? []);
	}, [liveTask.attachments]);

  // ===== Нормализация прав доступа (поддержка обеих схем пропсов) =====
  const scope: ContextScope = (() => {
    if (taskListType) return mapListTypeToScope(taskListType);
    if (contextScope) return contextScope;
    // fallback по самому таску
    if (task.status === 'completed' || (task as any).status === 'completedLate') return 'completed';
    return 'other';
  })();

  const isCtoFinal = isCTO ?? (userRole === 'cto');

  const isCompletedScope = scope === 'completed' || task.status === 'completed';
  const isRestrictedScope =
    scope === 'my-current' ||
    scope === 'incoming' ||
    scope === 'assigned-by-me';

  // completed — нельзя никому; restricted — только CTO; иначе — можно
  const canEdit = !isCompletedScope && (isCtoFinal || !isRestrictedScope);

  // «Принять» для incoming разрешаем авторизованным
  const canAcceptIncoming = scope === 'incoming' && !!userId;

  // ===== Локальное состояние rich-описания =====
  const [descriptionText, setDescriptionText] = useState('');
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [saving, setSaving] = useState(false);

	const { checklistDone, checklistTotal, checklistPct, hasIncomplete } = useMemo(() => {
		const t = checklistItems.length;
		const d = checklistItems.filter(i => i.completed).length;
		return {
			checklistDone: d,
			checklistTotal: t,
			checklistPct: t ? Math.round((d / t) * 100) : 100,
			hasIncomplete: t > 0 && d < t, // есть невыполненные пункты
		};
	}, [checklistItems]);

  // Инициализация из task.description (JSON / plain)
  useEffect(() => {
    if (!task?.description) {
      setDescriptionText('');
      setChecklistItems([]);
      setComments([]);
      return;
    }
    try {
      const parsed = JSON.parse(task.description) as RichDescription;
      setDescriptionText(parsed.description ?? '');
      setChecklistItems(parsed.checklist ?? []);
      setComments(parsed.comments ?? []);
      return;
    } catch { /* not JSON */ }

    const checklistRegex = /\[( |x|X)\]\s+([^;\n]+?)(?=\s*(?:;|\n|$))/g;
    const md: ChecklistItem[] = [];
    let m: RegExpExecArray | null;
    while ((m = checklistRegex.exec(task.description))) {
      md.push({ text: m[2].trim(), completed: /x/i.test(m[1]) });
    }
    setChecklistItems(md);
    const cleaned = task.description.replace(checklistRegex, '').replace(/;+/g, '').trim();
    setDescriptionText(cleaned);
    setComments([]);
  }, [task?.description]);

  // Сохранение
  const persist = useCallback(async (payload: RichDescription) => {
    setSaving(true);
    try {
      await updateTaskDescription(task.id, JSON.stringify(payload));
    } finally {
      setSaving(false);
    }
  }, [task.id, updateTaskDescription]);

  // Дебаунс авто-сохранений — только если можно редактировать
  const { run: scheduleSave, flush: flushSave } = useDebounced(() => {
    const payload: RichDescription = { description: descriptionText, checklist: checklistItems, comments };
    void persist(payload);
  }, 500);

  useEffect(() => { if (canEdit) scheduleSave(); }, [descriptionText, checklistItems, comments, scheduleSave, canEdit]);

	const [uploadingCount, setUploadingCount] = useState(0);
	const [deletingSet, setDeletingSet] = useState<Set<string>>(new Set());
	const busy = uploadingCount > 0 || deletingSet.size > 0 || saving;

	useEffect(() => {
		const beforeUnload = (e: BeforeUnloadEvent) => {
			if (busy) {
				e.preventDefault();
				e.returnValue = '';
			}
		};
		window.addEventListener('beforeunload', beforeUnload);
		return () => window.removeEventListener('beforeunload', beforeUnload);
	}, [busy]);

	const concurrency = 3;
	async function withSemaphore<T>(tasks: (() => Promise<T>)[], limit = concurrency): Promise<void> {
		const queue = [...tasks];
		const workers: Promise<void>[] = Array.from({ length: Math.min(limit, tasks.length) }).map(async () => {
			while (queue.length) {
				const job = queue.shift()!;
				try { await job(); } catch { /* ошибка уже обработана в onSelectFiles */ }
			}
		});
		await Promise.all(workers);
	}

  // Гарантированное сохранение при закрытии — только если можно редактировать
  const handleClose = useCallback(() => {
  if (busy) return;                 // блокируем закрытие
  if (canEdit) flushSave();
  onClose();
}, [busy, flushSave, onClose, canEdit]);

  const formatDate = useCallback((date?: string) => (date ? dayjs(date).format('DD.MM.YYYY HH:mm') : 'Не указано'), []);
  const isOverdue = useMemo(
    () => (task.due_date ? dayjs(task.due_date).isBefore(dayjs()) && task.status !== 'completed' : false),
    [task.due_date, task.status]
  );

  const toggleChecklistItem = useCallback((idx: number) => {
    if (!canEdit) return;
    setChecklistItems((prev) => prev.map((it, i) => (i === idx ? { ...it, completed: !it.completed } : it)));
  }, [canEdit]);

  const addChecklistItem = useCallback(() => { if (canEdit) setChecklistItems((p) => [...p, { text: '', completed: false }]); }, [canEdit]);
  const editChecklistItem = useCallback((idx: number, text: string) => { if (canEdit) setChecklistItems((p) => p.map((it, i) => (i === idx ? { ...it, text } : it))); }, [canEdit]);
  const removeChecklistItem = useCallback((idx: number) => { if (canEdit) setChecklistItems((p) => p.filter((_, i) => i !== idx)); }, [canEdit]);

  const addComment = useCallback(async () => {
    if (!canEdit) return;
    const trimmed = newComment.trim();
    if (!trimmed) return;
    const comment: Comment = { user: userMap[userId]?.name || 'Вы', text: trimmed, date: new Date().toISOString() };
    const next = [...comments, comment];
    setComments(next);
    setNewComment('');
    await persist({ description: descriptionText, checklist: checklistItems, comments: next });
  }, [newComment, userId, userMap, comments, descriptionText, checklistItems, persist, canEdit]);

	const onSelectFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const f = e.target.files;
		if (!f || f.length === 0) return;

		// готовим задачи по одному файлу (чтобы показать корректные ошибки)
		const files = Array.from(f);
		setUploadingCount((c) => c + files.length);

		try {
			await withSemaphore(
				files.map((file) => async () => {
					try {
						// addAttachments умеет пачкой, но тут по одному — чтобы ловить фейлы адресно
						await addAttachments(task.id, [file]);
					} catch (err) {
						console.error('Upload failed for', file.name, err);
						// Можно повесить ваш toast тут
					} finally {
						setUploadingCount((c) => c - 1);
					}
				})
			);
		} finally {
			e.target.value = '';
		}
	};

  const onDownload = async (path: string) => {
    const url = await getAttachmentUrl(path);
    window.open(url, '_blank');
  };

  const onRemove = async (path: string) => {
		setDeletingSet((s) => new Set(s).add(path));
		try {
			await deleteAttachment(task.id, path);
		} catch (err) {
			console.error('Delete failed for', path, err);
			// ваш toast
		} finally {
			setDeletingSet((s) => {
				const next = new Set(s); next.delete(path); return next;
			});
		}
	};

  return (
    <div
			className={`${darkMode ? 'bg-black/40' : 'bg-black/30'} fixed inset-0 flex items-center justify-center backdrop-blur-sm p-4 z-50`}
			role="dialog"
			aria-modal="true"
			onClick={() => { /* клик по фону — игнор, закрытие только по кнопке */ }}
			onKeyDown={(e) => { if (e.key === 'Escape') { e.preventDefault(); if (!busy) handleClose(); } }}
			tabIndex={-1}
		>
			<div
				className={`rounded-xl shadow-xl max-w-xl w-full p-6 space-y-6 max-h-[85vh] overflow-hidden flex flex-col ${
					darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'
				}`}
				onClick={(e) => e.stopPropagation()}  // клики внутри не всплывают на фон
				aria-busy={busy}
			>
        {/* Header */}
        <header className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <PriorityBadge priority={task.priority} darkMode={darkMode} />
            <h2 className="text-xl font-bold">{task.title}</h2>
          </div>
          <button
						onClick={handleClose}
						disabled={busy}
						title={busy ? 'Дождитесь завершения операций' : 'Закрыть'}
						className={`p-1 rounded-full ${
							darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-200 text-gray-600'
						} ${busy ? 'opacity-50 cursor-not-allowed' : ''}`}
						aria-label="Закрыть"
					>
						✕
					</button>
        </header>

        {/* Meta */}
        <section className="text-sm grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <div className="opacity-70">Создано</div>
            <div>{formatDate(task.created_at)}</div>
          </div>
          <div className="space-y-1">
            <div className="opacity-70">Дедлайн</div>
            <div className={isOverdue ? 'text-red-500 font-medium' : ''}>{formatDate(task.due_date || undefined)}</div>
          </div>
          <div className="space-y-1">
            <div className="opacity-70">Статус</div>
            <div className="capitalize">{task.status}</div>
          </div>
          <div className="space-y-1">
            <div className="opacity-70">Ответственный</div>
            <div>{task.assigned_to ? userMap[task.assigned_to]?.name ?? task.assigned_to : '—'}</div>
          </div>
        </section>

        {/* Body */}
        <section className="flex-1 min-h-0 overflow-y-auto space-y-6 pr-1">
          {/* Description */}
          <div>
            <div className="text-sm font-medium mb-2">Описание</div>
            <textarea
              className={`w-full min-h-[120px] rounded-lg p-3 border outline-none ${
                darkMode
                  ? 'bg-gray-700 text-gray-100 border-gray-600 placeholder-gray-400'
                  : 'bg-white text-gray-800 border-gray-300 placeholder-gray-500'
              }`}
              placeholder={canEdit ? 'Добавьте детали…' : 'Редактирование недоступно'}
              value={descriptionText}
              onChange={(e) => canEdit && setDescriptionText(e.target.value)}
              disabled={!canEdit}
            />
            {!canEdit && <div className="text-xs opacity-60 mt-1">Изменение недоступно по правилам доступа</div>}
          </div>
					<section className="space-y-3">
						<div className="text-sm font-medium">Вложения</div>

						{canEdit && (
							<label
								className={`inline-flex items-center gap-2 px-3 py-2 rounded cursor-pointer
									${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'}
									${busy ? 'opacity-50 cursor-not-allowed' : ''}`}
							>
								<input
									type="file"
									multiple
									className="hidden"
									onChange={onSelectFiles}
									accept="*/*"
									disabled={busy}
								/>
								{uploadingCount > 0 ? `Загрузка… (${uploadingCount})` : 'Добавить файлы'}
							</label>
						)}

						<div className="space-y-2">
							{(task.attachments ?? []).length === 0 && (
								<div className="text-sm opacity-60">Нет вложений</div>
							)}

							{(task.attachments ?? []).map((a, i) => (
								<div key={a.path} className={`flex items-center justify-between rounded p-2 text-sm
									${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
									<div className="truncate mr-2">
										<div className="font-medium truncate">{a.name}</div>
										<div className="opacity-60 text-xs">{a.path}</div>
									</div>
									<div className="flex items-center gap-2">
										<button
											onClick={() => onDownload(a.path)}
											disabled={busy}
											className={`${darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'} px-2 py-1 rounded
												${busy ? 'opacity-50 cursor-not-allowed' : ''}`}
										>
											Скачать
										</button>
										{canEdit && (
											<button
												onClick={() => onRemove(a.path)}
												disabled={deletingSet.has(a.path) || busy}
												className={`${darkMode ? 'hover:bg-gray-600' : 'hover:bg-gray-200'} px-2 py-1 rounded flex items-center gap-1
													${(deletingSet.has(a.path) || busy) ? 'opacity-50 cursor-not-allowed' : ''}`}
											>
												{deletingSet.has(a.path) ? 'Удаление…' : 'Удалить'}
											</button>
										)}
									</div>
								</div>
							))}
						</div>
					</section>

          {/* Checklist */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm font-medium">Чек-лист</div>
							<span
								className={`text-[11px] px-2 py-0.5 rounded-full ${
									hasIncomplete
										? (darkMode ? 'bg-gray-500/20 text-teal-300' : 'bg-yellow-100 text-yellow-700')
										: (darkMode ? 'bg-green-500/20 text-green-300' : 'bg-green-100 text-green-700')
								}`}
							>
								{hasIncomplete ? `Осталось ${checklistTotal - checklistDone}` : 'Нет дополнительных задач'}
							</span>
              {canEdit && (
                <button
                  onClick={addChecklistItem}
                  className={`px-2 py-1 rounded text-sm ${
                    darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  + Пункт
                </button>
              )}
            </div>

            <div className="space-y-2">
              {checklistItems.map((it, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="h-4 w-4"
                    checked={it.completed}
                    onChange={() => toggleChecklistItem(idx)}
                    disabled={!canEdit}
                  />
                  <input
                    className={`flex-1 rounded px-2 py-1 text-sm outline-none ${
                      darkMode
                        ? 'bg-gray-700 text-gray-100 border border-gray-600'
                        : 'bg-white text-gray-800 border border-gray-300'
                    }`}
                    value={it.text}
                    onChange={(e) => editChecklistItem(idx, e.target.value)}
                    placeholder={`Пункт ${idx + 1}`}
                    disabled={!canEdit}
                  />
                  {canEdit && (
                    <button
                      onClick={() => removeChecklistItem(idx)}
                      className={`px-2 py-1 rounded text-sm ${darkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`}
                      aria-label="Удалить пункт"
                    >
                      🗑
                    </button>
                  )}
                </div>
              ))}
            </div>
						<div className={`h-1 rounded ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} mt-3`}>
							<div
								className={`h-1 rounded ${darkMode ? 'bg-teal-500' : 'bg-teal-300'}`}
								style={{ width: `${checklistPct}%` }}
							/>
						</div>
          </div>

          {/* Comments */}
          <div>
            <div className="text-sm font-medium mb-2">Комментарии</div>
            <div className="space-y-3">
              {comments.length === 0 && <div className="text-sm opacity-60">Пока нет комментариев</div>}
              {comments.map((c, i) => (
                <div key={i} className={`rounded-lg p-2 text-sm ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                  <div className="opacity-70 mb-1">
                    <span className="font-medium">{c.user}</span> • {formatDate(c.date)}
                  </div>
                  <div>{c.text}</div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-2">
              <input
                className={`flex-1 rounded px-3 py-2 outline-none ${
                  darkMode
                    ? 'bg-gray-700 text-gray-100 border border-gray-600'
                    : 'bg-white text-gray-800 border border-gray-300'
                }`}
                placeholder={canEdit ? 'Оставить комментарий…' : 'Комментарии закрыты'}
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                onKeyDown={(e) => {
                  if (!canEdit) return;
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void addComment();
                  }
                }}
                disabled={!canEdit}
              />
              <button
                onClick={addComment}
                disabled={!canEdit}
                className={`px-3 py-2 rounded ${
                  darkMode ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
                } ${!canEdit ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                Отправить
              </button>
            </div>
          </div>
        </section>

        {/* Footer: действия по статусу */}
        <footer className="flex items-center justify-between pt-2 border-t border-black/10 dark:border-white/10">
					<div className="text-xs opacity-60">
						{busy
							? (uploadingCount > 0
									? `Загрузка файлов: ${uploadingCount}…`
									: `Удаление файлов…`)
							: canEdit
								? (saving
										? 'Сохранение…'
										: hasIncomplete
											? 'Завершение недоступно: есть невыполненные пункты чек-листа'
											: 'Все изменения сохранены')
								: 'Редактирование ограничено политикой доступа'}
					</div>

					<div className="flex items-center gap-2">
						{task.status === 'incoming' && (
							<>
								<button
									onClick={onReject}
									disabled={busy}
									className={`px-4 py-2 rounded-md ${
										darkMode ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30' : 'bg-red-50 text-red-600 hover:bg-red-100'
									} ${busy ? 'opacity-50 cursor-not-allowed' : ''}`}
								>
									Отклонить
								</button>
								<button
									onClick={onAccept}
									disabled={!userId || busy}
									className={`px-4 py-2 rounded-md ${
										darkMode ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
									} ${(!userId || busy) ? 'opacity-50 cursor-not-allowed' : ''}`}
								>
									Принять
								</button>
							</>
						)}

						{task.status === 'active' && task.assigned_to === userId && (
							<button
								onClick={() => { if (!hasIncomplete) onComplete(); }}
								disabled={isCompletedScope || hasIncomplete || busy}
								title={hasIncomplete ? 'Завершить нельзя: есть невыполненные пункты чек-листа' : undefined}
								className={`px-4 py-2 rounded-md ${
									darkMode ? 'bg-green-600 hover:bg-green-700 text-white' : 'bg-green-600 hover:bg-green-700 text-white'
								} ${(isCompletedScope || hasIncomplete || busy) ? 'opacity-50 cursor-not-allowed' : ''}`}
							>
								Завершить
							</button>
						)}
					</div>
				</footer>
      </div>
    </div>
  );
});

TaskModal.displayName = 'TaskModal';
