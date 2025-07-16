import { useRef, useEffect, useState } from 'react';
import { useAIChatContext } from '../hooks/UseAIChatContext';
import ChatBubble from './ChatBubble';
import { Send } from 'lucide-react';

export default function ChatPage() {
  const { state, sendMessage } = useAIChatContext();
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [state.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || state.loading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <main className="flex-1 overflow-y-auto p-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {state.messages.map((m, i) => <ChatBubble key={i} message={m} />)}
          <div ref={endRef} />
        </div>
      </main>

      <footer className="bg-white dark:bg-gray-800 p-4">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            placeholder="Type your message..."
            disabled={state.loading}
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
            disabled={state.loading || !input.trim()}
          >
            <Send size={18} />
          </button>
        </form>
      </footer>
    </div>
  );
}