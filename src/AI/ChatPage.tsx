import React, { useState, useRef, useEffect } from 'react';
import { useAppContext } from './AppContext';
import ChatMessage from './ChatMessage';
import SentimentDisplay from './SentimentDisplay';
import KeyTopicsDisplay from './KeyTopicsDisplay';

interface AIProvider {
  id: string;
  name: string;
  icon: string;
  color: string;
}

const ChatPage = () => {
  const { state, sendMessage, resendMessage, editMessage, setProvider } = useAppContext();
  const [input, setInput] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const availableProviders: AIProvider[] = [
    { id: 'gpt-4', name: 'GPT-4', icon: '🤖', color: 'bg-blue-100 text-blue-800' },
    { id: 'claude-3', name: 'Claude 3', icon: '🧠', color: 'bg-amber-100 text-amber-800' },
    { id: 'gemini-pro', name: 'Gemini', icon: '✨', color: 'bg-purple-100 text-purple-800' },
    { id: 'llama-3', name: 'Llama 3', icon: '🦙', color: 'bg-orange-100 text-orange-800' },
  ];

  useEffect(() => {
    scrollToBottom();
  }, [state.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || state.loading) return;
    
    if (editingId) {
      editMessage(editingId, input);
      setEditingId(null);
    } else {
      await sendMessage(input);
    }
    setInput('');
  };

  const handleEdit = (id: string, content: string) => {
    setEditingId(id);
    setInput(content);
  };

  const currentProviderData = availableProviders.find(p => p.id === state.currentProvider);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 shadow-md">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-2xl font-bold text-white flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
            LoryAI Chat
          </h1>
          
          {/* AI Model Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-sm text-white/80">AI Model:</span>
            <div className="flex flex-wrap gap-2">
              {availableProviders.map((provider) => (
                <button
                  key={provider.id}
                  onClick={() => setProvider(provider.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                    state.currentProvider === provider.id
                      ? `${provider.color} shadow-sm`
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <span className="text-base">{provider.icon}</span>
                  <span>{provider.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      
      {/* Main chat area */}
      <main className="flex-1 overflow-y-auto p-4 max-w-4xl w-full mx-auto">
        {state.messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="bg-white p-6 rounded-xl shadow-sm w-full max-w-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-indigo-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <h2 className="text-xl font-semibold text-gray-700 mb-2">Start a conversation</h2>
              <p className="text-gray-500 mb-4">Ask anything to your AI assistant or try one of these prompts:</p>
              <div className="grid grid-cols-1 gap-2">
                {[
                  "Explain quantum computing in simple terms",
                  "Suggest creative birthday party ideas",
                  "How do I make a good impression at a job interview?"
                ].map((prompt) => (
                  <button
                    key={prompt}
                    onClick={() => setInput(prompt)}
                    className="text-left p-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-700 text-sm"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {state.messages.map((message, index) => (
              <div key={`${message.id}-${index}`} className="group">
                <ChatMessage 
                  message={message}
                  onEdit={() => handleEdit(message.id, message.content)}
                  onResend={() => resendMessage(message.id)}
                />
                {message.role === 'assistant' && message.status === 'completed' && (
                  <div className="flex flex-wrap gap-2 mt-2 ml-16 pl-2">
                    {message.sentiment && (
                      <SentimentDisplay sentiment={message.sentiment} />
                    )}
                    {message.topics && message.topics.length > 0 && (
                      <KeyTopicsDisplay topics={message.topics} />
                    )}
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </main>
      
      {/* Error message */}
      {state.error && (
        <div className="max-w-4xl mx-auto w-full px-4">
          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
            <div className="flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-red-500 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <span className="font-medium text-red-700">{state.error}</span>
            </div>
          </div>
        </div>
      )}
      
      {/* Input form */}
      <div className="bg-white border-t border-gray-200 py-4 px-4 sticky bottom-0">
        <form onSubmit={handleSubmit} className="max-w-4xl mx-auto">
          <div className="flex items-end space-x-2">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  editingId 
                    ? "Editing your message..." 
                    : "Type your message here..."
                }
                className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all pr-12"
                disabled={state.loading}
              />
              {input && (
                <button
                  type="button"
                  onClick={() => setInput('')}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </button>
              )}
            </div>
            <button
              type="submit"
              className={`bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium flex items-center ${
                state.loading ? 'opacity-70 cursor-not-allowed' : 'hover:from-indigo-700 hover:to-purple-700'
              } transition-all shadow-md`}
              disabled={state.loading || !input.trim()}
            >
              {state.loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : editingId ? (
                'Update'
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.707l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z" clipRule="evenodd" />
                  </svg>
                  Send
                </>
              )}
            </button>
          </div>
          <div className="mt-2 text-sm text-gray-500 flex justify-between items-center">
            <span className="inline-flex items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Connected to: 
              <span className={`font-medium ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs ${currentProviderData?.color}`}>
                {currentProviderData?.icon} {currentProviderData?.name}
              </span>
            </span>
            {state.loading && (
              <span className="inline-flex items-center text-indigo-600">
                <svg className="animate-spin h-4 w-4 mr-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating response...
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatPage;