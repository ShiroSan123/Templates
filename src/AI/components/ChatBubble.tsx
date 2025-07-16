import type { ChatMessage } from '../lib/types';
import { Bot, User } from 'lucide-react';
import { clsx } from 'clsx';
import { format } from 'date-fns';

export default function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === 'user';
  return (
    <div className={clsx('flex', isUser ? 'justify-end' : 'justify-start')}>
      <div
        className={clsx(
          'max-w-[80%] rounded-2xl px-4 py-2.5 shadow-sm',
          isUser
            ? 'bg-indigo-600 text-white rounded-br-none'
            : 'bg-gray-200 dark:bg-gray-700 rounded-bl-none'
        )}
      >
        <div className="flex items-center gap-2 text-xs mb-1">
          {isUser ? <User size={14} /> : <Bot size={14} />}
          <span>{isUser ? 'You' : message.provider}</span>
          <span className="ml-auto">{format(message.timestamp, 'HH:mm')}</span>
        </div>
        <div className="whitespace-pre-wrap">{message.content}</div>
      </div>
    </div>
  );
}