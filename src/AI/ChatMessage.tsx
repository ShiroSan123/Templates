// src/components/ChatMessage.tsx
import React from 'react';
import type { ChatMessage } from './types';
import { PencilIcon, ArrowPathIcon } from '@heroicons/react/24/outline';

const ChatMessage = ({ 
  message, 
  onEdit, 
  onResend 
}: {
  message: ChatMessage;
  onEdit: () => void;
  onResend: () => void;
}) => {
  const isUser = message.role === 'user';
  const isError = message.status === 'error';
  const isLoading = message.status === 'loading';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[80%] rounded-xl p-4 ${
          isUser
            ? 'bg-blue-100 rounded-br-none'
            : isError
            ? 'bg-red-100 rounded-bl-none'
            : 'bg-gray-100 rounded-bl-none'
        }`}
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="font-medium text-sm mb-1">
              {isUser ? 'Вы' : message.provider}
            </div>
            {isLoading ? (
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce delay-300"></div>
              </div>
            ) : (
              <div className="whitespace-pre-wrap">{message.content}</div>
            )}
          </div>
          
          <div className="ml-2 flex opacity-0 group-hover:opacity-100 transition-opacity">
            {isUser && !isLoading && (
              <button 
                onClick={onEdit}
                className="p-1 text-gray-500 hover:text-blue-600"
              >
                <PencilIcon className="w-4 h-4" />
              </button>
            )}
            {isError && (
              <button
                onClick={onResend}
                className="p-1 text-gray-500 hover:text-blue-600"
              >
                <ArrowPathIcon className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-2">
          {message.timestamp.toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;