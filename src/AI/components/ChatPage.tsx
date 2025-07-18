import { useRef, useEffect, useState } from 'react';
import { useAIChatContext } from '../hooks/UseAIChatContext';
import ChatBubble from './ChatBubble';
import { Send, Settings, Languages } from 'lucide-react';
import { Language } from '../lib/types';
import { CommunicationStyle } from '../lib/types';

export default function ChatPage() {
  const { state, sendMessage, dispatch, setLanguage, setStyle } = useAIChatContext();
  const [input, setInput] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [state.messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!input.trim() || state.loading) return;
    
    // Создаем скрытое сообщение с техническими параметрами
    const messageData = {
      content: input,
      language: state.language || 'ru',
      style: state.style || 'friendly',
      strictLanguage: true
    };
    
    // Отправляем как строку JSON, но пользователь видит только текст
    sendMessage(JSON.stringify(messageData));
    setInput('');
  };

  const handleProviderChange = (providerId: string) => {
    dispatch({ type: 'SET_CURRENT_PROVIDER', payload: providerId });
  };

  const availableLanguages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  ];

  const availableStyles = [
    { id: 'friendly', name: '😊 Friendly', color: 'bg-blue-100 text-blue-800' },
    { id: 'professional', name: '💼 Professional', color: 'bg-green-100 text-green-800' },
    { id: 'formal', name: '🎩 Formal', color: 'bg-purple-100 text-purple-800' },
    { id: 'academic', name: '📚 Academic', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'aggressive', name: '🔥 Aggressive', color: 'bg-red-100 text-red-800' },
    { id: 'sarcastic', name: '🤨 Sarcastic', color: 'bg-orange-100 text-orange-800' },
    { id: 'poetic', name: '🌸 Poetic', color: 'bg-pink-100 text-pink-800' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header with settings button */}
      <header className="bg-white dark:bg-gray-800 p-4 border-b flex justify-between items-center">
        <h1 className="text-xl font-bold">AI Chat</h1>
        <div className="flex items-center gap-4">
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
                onChange={(e) => handleProviderChange(e.target.value)}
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
                onChange={(e) => setLanguage(e.target.value as Language)}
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
                {availableStyles.map(style => (
                  <button
                    key={style.id}
                    onClick={() => setStyle(style.id as CommunicationStyle)}
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      style.color
                    } ${
                      state.style === style.id 
                        ? 'ring-2 ring-offset-1 ring-blue-500' 
                        : 'hover:opacity-80'
                    }`}
                  >
                    {style.name}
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
            // Парсим сообщение, но показываем только content пользователю
            let messageContent = m.content;
            try {
              const parsed = JSON.parse(m.content);
              if (parsed.content) {
                messageContent = parsed.content;
              }
            } catch (e) {
              // Если не JSON, оставляем как есть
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
            onChange={(e) => setInput(e.target.value)}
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
    fr: 'Écrivez votre message (AI répondra en français)',
    de: 'Schreiben Sie eine Nachricht (AI antwortet auf Deutsch)'
  };

  const currentStyle = style || 'friendly';
  const currentLanguage = language || 'ru';

  return `${languageMap[currentLanguage]} (${styleInstructions[currentStyle]})`;
}