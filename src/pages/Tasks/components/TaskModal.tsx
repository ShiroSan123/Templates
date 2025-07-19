import React from 'react';
import dayjs from 'dayjs';
import { FullTask, Comment, ChecklistItem, TaskStatus } from '../../../shared/types';
import { PriorityBadge } from './PriorityBadge';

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

export const TaskModal: React.FC<Props> = ({
  task,
  userMap,
  userId,
  onAccept,
  onReject,
  onComplete,
  onClose,
  darkMode,
}) => {
  const [newComment, setNewComment] = React.useState('');
  const [comments, setComments] = React.useState<Comment[]>([]);
  const [checklistItems, setChecklistItems] = React.useState<ChecklistItem[]>([]);
  const [isChecklistMode, setIsChecklistMode] = React.useState(false);

  React.useEffect(() => {
    parseTaskDescription();
  }, [task.description]);

  const parseTaskDescription = () => {
    if (!task.description) {
      setComments([{
        user: userMap[task.author_id]?.name || 'Автор',
        text: 'Описание отсутствует',
        date: task.created_at || new Date().toISOString()
      }]);
      setChecklistItems([]);
      setIsChecklistMode(false);
      return;
    }

    // Проверяем формат чеклиста
    const checklistPattern = /\[(x| )\] (.*?)(?=(; \[(x| )\]|$))/g;
    const matches = [...task.description.matchAll(checklistPattern)];

    if (matches.length > 0) {
      const items = matches.map(match => ({
        text: match[2].trim(),
        completed: match[1] === 'x'
      }));
      setChecklistItems(items);
      setIsChecklistMode(true);
    } else {
      setComments([{
        user: userMap[task.author_id]?.name || 'Автор',
        text: task.description,
        date: task.created_at || new Date().toISOString()
      }]);
      setIsChecklistMode(false);
    }
  };

  const formatDate = (date?: string) => {
    return date ? dayjs(date).format('DD.MM.YYYY HH:mm') : 'Не указано';
  };

  const isOverdue = task.due_date 
    ? dayjs(task.due_date).isBefore(dayjs()) && task.status !== 'completed'
    : false;

  const toggleChecklistItem = (index: number) => {
    if (task.status !== 'active') return;
    
    const updatedItems = [...checklistItems];
    updatedItems[index].completed = !updatedItems[index].completed;
    setChecklistItems(updatedItems);
  };

  const addComment = () => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      user: userMap[userId]?.name || 'Вы',
      text: newComment,
      date: new Date().toISOString()
    };
    
    setComments([...comments, comment]);
    setNewComment('');
  };

  return (
    <div className={`fixed inset-0 flex items-center justify-center ${
      darkMode ? 'bg-black/40' : 'bg-black/30'
    } backdrop-blur-sm p-4 z-50`}>
      <div className={`rounded-xl shadow-xl max-w-md w-full p-6 space-y-6 max-h-[80vh] overflow-hidden flex flex-col ${
        darkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'
      }`}>
        <header className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <PriorityBadge priority={task.priority} darkMode={darkMode} />
            <h2 className="text-xl font-bold">{task.title}</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-1 rounded-full ${
              darkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-200 text-gray-600'
            }`}
          >
            ✕
          </button>
        </header>

        <div className="flex-grow overflow-y-auto pr-2">
          {isChecklistMode && task.status === 'active' && (
            <div className="mb-6">
              <h3 className="font-medium mb-2">Чек-лист:</h3>
              <div className="space-y-2">
                {checklistItems.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleChecklistItem(index)}
                      className={`mt-1 mr-2 ${darkMode ? 'accent-blue-500' : ''}`}
                    />
                    <span className={item.completed ? 'line-through opacity-70' : ''}>
                      {item.text}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                Прогресс: {checklistItems.filter(i => i.completed).length} / {checklistItems.length}
              </div>
            </div>
          )}

          {(!isChecklistMode || task.status !== 'active') && (
            <div className="mb-6">
              <h3 className="font-medium mb-2">Описание:</h3>
              <p className={`whitespace-pre-line ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {task.description || 'Описание отсутствует'}
              </p>
            </div>
          )}

          <div className="mb-6">
            <h3 className="font-medium mb-2">Комментарии:</h3>
            {comments.length > 0 ? (
              <div className="space-y-3">
                {comments.map((comment, index) => (
                  <div key={index} className={`p-3 rounded-lg ${
                    darkMode ? 'bg-gray-700' : 'bg-gray-100'
                  }`}>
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
                disabled={!newComment.trim()}
                className={`mt-2 px-3 py-1 rounded-md ${
                  darkMode 
                    ? 'bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900' 
                    : 'bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300'
                } text-white`}
              >
                Отправить
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className={`font-medium ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>Статус:</span>
              <span className="ml-2 capitalize">{task.status}</span>
            </div>
            
            <div>
              <span className={`font-medium ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>Создана:</span>
              <span className="ml-2">{formatDate(task.created_at)}</span>
            </div>
            
            {task.assigned_to && (
              <div>
                <span className={`font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {task.assigned_to === userId ? 'Назначена вам' : 'Исполнитель'}:
                </span>
                <span className="ml-2">
                  {userMap[task.assigned_to]?.name || 'Неизвестный пользователь'}
                </span>
              </div>
            )}
            
            {task.due_date && (
              <div>
                <span className={`font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Срок выполнения:</span>
                <span className={`ml-2 ${isOverdue ? 'text-red-500' : ''}`}>
                  {formatDate(task.due_date)}
                  {isOverdue && ' (просрочено)'}
                </span>
              </div>
            )}

            {task.date_completed && task.status === 'completed' && (
              <div className="col-span-2">
                <span className={`font-medium ${
                  darkMode ? 'text-gray-400' : 'text-gray-500'
                }`}>Завершена:</span>
                <span className="ml-2">{formatDate(task.date_completed)}</span>
              </div>
            )}
          </div>
        </div>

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
};