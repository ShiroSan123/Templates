// src/components/ChatPage.tsx

import { useRef, useEffect, useState } from 'react';
import { useAIChatContext } from '../hooks/UseAIChatContext';
import ChatBubble from './ChatBubble';
import { Send, Settings, Languages, Download } from 'lucide-react';
import type { Language, CommunicationStyle } from '../lib/types';
import type { SendRequestArgs } from '../lib/types';

export default function ChatPage() {
  const { state, sendMessage, dispatch, setLanguage, setStyle } = useAIChatContext();
  const [input, setInput] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || state.loading) return;

    const messageData: SendRequestArgs = {
      content: input,
      language: state.language,
      style: state.style,
      strictLanguage: true
    };

    sendMessage(messageData);
    setInput('');
  };

  const handleProviderChange = (providerId: string) => {
    dispatch({ type: 'SET_CURRENT_PROVIDER', payload: providerId });
  };

  const handleExport = () => {
    const lines = state.messages.map(m => {
      const who = m.role === 'user' ? 'User' : 'Assistant';
      return `${who} (${m.timestamp.toLocaleString()}): ${m.content}`;
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'chat_history.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const availableLanguages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  ] as const;

  const availableStyles = [
    { id: 'friendly', name: '😊 Friendly', color: 'bg-blue-100 text-blue-800' },
    { id: 'professional', name: '💼 Professional', color: 'bg-green-100 text-green-800' },
    { id: 'formal', name: '🎩 Formal', color: 'bg-purple-100 text-purple-800' },
    { id: 'academic', name: '📚 Academic', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'aggressive', name: '🔥 Aggressive', color: 'bg-red-100 text-red-800' },
    { id: 'sarcastic', name: '🤨 Sarcastic', color: 'bg-orange-100 text-orange-800' },
    { id: 'poetic', name: '🌸 Poetic', color: 'bg-pink-100 text-pink-800' },
  ] as const;

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header with export and settings */}
      <header className="bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center">
        <h1 className="text-xl font-bold">AI Chat</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={handleExport}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
            title="Export chat to .txt"
          >
            <Download size={20} />
          </button>
          <span className="text-sm flex items-center gap-1">
            <Languages size={16} />
            {availableLanguages.find(l => l.code === state.language)?.flag}
            {availableLanguages.find(l => l.code === state.language)?.name}
          </span>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Settings panel */}
      {showSettings && (
        <div className="bg-white dark:bg-gray-800 p-4 border-b shadow-md">
          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Provider selection */}
            <div>
              <label className="block text-sm font-medium mb-1">AI Model</label>
              <select
                value={state.currentProvider}
                onChange={e => handleProviderChange(e.target.value)}
                className="w-full border rounded p-2 text-sm dark:bg-gray-700"
              >
                {state.providers.map(provider => (
                  <option key={provider.id} value={provider.id}>
                    {provider.name} ({provider.model})
                  </option>
                ))}
              </select>
            </div>

            {/* Language selection */}
            <div>
              <label className="block text-sm font-medium mb-1">Language</label>
              <select
                value={state.language || 'en'}
                onChange={e => setLanguage(e.target.value as Language)}
                className="w-full border rounded p-2 text-sm dark:bg-gray-700"
              >
                {availableLanguages.map(lang => (
                  <option key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Communication style */}
            <div>
              <label className="block text-sm font-medium mb-1">Response Style</label>
              <div className="flex flex-wrap gap-2">
                {availableStyles.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setStyle(s.id as CommunicationStyle)}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${s.color} ${
                      state.style === s.id ? 'ring-2 ring-offset-1 ring-blue-500' : 'hover:opacity-80'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat messages */}
      <main className="flex-1 overflow-y-auto p-4">
        <div className="max-w-3xl mx-auto space-y-4">
          {state.messages.map((m, i) => {
            let messageContent = m.content;
            try {
              const parsed = JSON.parse(m.content);
              if (parsed.content) messageContent = parsed.content;
            } catch {
              // not JSON, ignore
            }
            return (
              <ChatBubble
                key={i}
                message={{ ...m, content: messageContent }}
                currentProvider={state.providers.find(p => p.id === m.provider)}
                currentStyle={state.style}
              />
            );
          })}
          <div ref={endRef} />
        </div>
      </main>

      {/* Message input */}
      <footer className="bg-white dark:bg-gray-800 p-4 border-t">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto flex gap-2">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            className="flex-1 rounded-lg border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700"
            placeholder={getPlaceholder(state.language, state.style)}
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

function getPlaceholder(language?: string, style?: string) {
  const styleInstructions: Record<string, string> = {
    friendly: 'AI will reply friendly 😊',
    professional: 'AI will reply professionally 💼',
    formal: 'AI will reply formally 🎩',
    academic: 'AI will reply academically 📚',
    aggressive: 'AI will reply aggressively 🔥',
    sarcastic: 'AI will reply sarcastically 🤨',
    poetic: 'AI will reply poetically 🌸'
  };

  const languageMap: Record<string, string> = {
    en: 'Type your message (AI will reply in English)',
    ru: 'Напишите сообщение (AI ответит на русском)',
    es: 'Escribe tu mensaje (AI responderá en español)',
    fr: 'Écrivez votre сообщение (AI répondra en français)',
    de: 'Schreiben Sie eine Nachricht (AI antwortet auf Deutsch)'
  };

  const currentStyle = style || 'friendly';
  const currentLanguage = language || 'ru';

  return `${languageMap[currentLanguage]} (${styleInstructions[currentStyle]})`;
}
