import React, { useState, useEffect, useRef, useContext } from 'react';
import axios, { AxiosError } from 'axios';
import { useNavigate } from 'react-router-dom';

// Типы для конфигурации API
type ApiConfig = {
  name: string;
  baseUrl: string;
  model: string;
  requiredHeaders: Record<string, string>;
  requestBuilder: (input: string) => any;
  responseParser: (response: any) => string;
};

// Контекст для темы
const ThemeContext = React.createContext({
  darkMode: false,
  toggleDarkMode: () => {},
});

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const ChatPage = () => {
  const { darkMode, toggleDarkMode } = useContext(ThemeContext);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [error, setError] = useState('');
  const [selectedApi, setSelectedApi] = useState<string>('openai');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Конфигурации для разных API
  const apiConfigs: Record<string, ApiConfig> = {
    openai: {
      name: 'OpenAI',
      baseUrl: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-3.5-turbo',
      requiredHeaders: {
        'Content-Type': 'application/json',
      },
      requestBuilder: (input: string) => ({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: input }],
        temperature: 0.7,
      }),
      responseParser: (response) => response.choices[0].message.content,
    },
    anthropic: {
      name: 'Anthropic',
      baseUrl: 'https://api.anthropic.com/v1/messages',
      model: 'claude-3-opus-20240229',
      requiredHeaders: {
        'Content-Type': 'application/json',
        'anthropic-version': '2023-06-01',
      },
      requestBuilder: (input: string) => ({
        model: 'claude-3-opus-20240229',
        max_tokens: 1024,
        messages: [{ role: 'user', content: input }],
      }),
      responseParser: (response) => response.content[0].text,
    },
    deepseek: {
      name: 'DeepSeek',
      baseUrl: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat',
      requiredHeaders: {
        'Content-Type': 'application/json',
      },
      requestBuilder: (input: string) => ({
        model: 'deepseek-chat',
        messages: [{ role: 'user', content: input }],
        temperature: 0.7,
      }),
      responseParser: (response) => response.choices[0].message.content,
    },
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const savedApiKey = localStorage.getItem('ai_api_key');
    const savedApi = localStorage.getItem('selected_api');
    if (savedApiKey) setApiKey(savedApiKey);
    if (savedApi) setSelectedApi(savedApi);
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!input.trim() || isLoading) return;
    if (!apiKey) {
      setError('Please enter your API key in settings');
      setShowSettings(true);
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError('');

    try {
      const config = apiConfigs[selectedApi];
      if (!config) throw new Error('Selected API configuration not found');

      const headers = {
        ...config.requiredHeaders,
        'Authorization': `Bearer ${apiKey}`,
      };

      const response = await axios.post(
        config.baseUrl,
        config.requestBuilder(input),
        { headers }
      );

      const aiResponse = config.responseParser(response.data);
      
      const aiMessage: Message = {
        id: Date.now().toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (err) {
      const error = err as AxiosError;
      console.error('API Error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
      });

      const errorMessage = (error.response?.data as any)?.error?.message || 
                         error.message || 
                         'Failed to get response from AI API';
      setError(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const saveSettings = () => {
    localStorage.setItem('ai_api_key', apiKey);
    localStorage.setItem('selected_api', selectedApi);
    setShowSettings(false);
    setError('');
  };

  const clearChat = () => {
    setMessages([]);
  };

  // ... (остальная разметка остается аналогичной, но с добавлением выбора API)

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Header */}
      <header className={`${darkMode ? 'bg-gray-800' : 'bg-indigo-600'} text-white shadow-md`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Universal AI Chat</h1>
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleDarkMode}
              className="p-2 rounded-full hover:bg-opacity-20 hover:bg-white transition-colors"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button 
              onClick={() => navigate('/')}
              className="px-4 py-2 bg-white text-indigo-600 rounded-md hover:bg-gray-100 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className={`max-w-4xl mx-auto rounded-xl shadow-md overflow-hidden transition-colors ${
          darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'
        }`}>
          
          {/* Chat Header with API Selector */}
          <div className={`p-4 flex justify-between items-center ${
            darkMode ? 'bg-gray-700' : 'bg-indigo-600'
          } text-white`}>
            <div>
              <h2 className="text-xl font-semibold">AI Assistant</h2>
              <p className={`text-sm ${
                darkMode ? 'text-gray-300' : 'text-indigo-100'
              }`}>Using {apiConfigs[selectedApi]?.name || 'Unknown'} API</p>
            </div>
            <div className="flex space-x-2">
              <button 
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 rounded-full hover:bg-opacity-20 hover:bg-white transition-colors"
                title="Settings"
              >
                ⚙️
              </button>
              <button 
                onClick={clearChat}
                className="p-2 rounded-full hover:bg-opacity-20 hover:bg-white transition-colors"
                title="Clear chat"
              >
                🗑️
              </button>
            </div>
          </div>

          {/* Settings Panel */}
          {showSettings && (
            <div className={`p-4 border-b ${
              darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'
            }`}>
              <h3 className="font-medium text-lg mb-3">API Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium mb-1 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>Select AI Provider:</label>
                  <select
                    value={selectedApi}
                    onChange={(e) => setSelectedApi(e.target.value)}
                    className={`${
                      darkMode
                        ? 'bg-gray-600 border-gray-500 text-white'
                        : 'bg-white border-gray-300'
                    } w-full p-2 border rounded`}
                  >
                    {Object.keys(apiConfigs).map((apiKey) => (
                      <option key={apiKey} value={apiKey}>
                        {apiConfigs[apiKey].name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-medium mb-1 ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>API Key:</label>
                  <input
                    type="password"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    placeholder={`Enter your ${apiConfigs[selectedApi]?.name || 'AI'} API key`}
                    className={`${
                      darkMode
                        ? 'bg-gray-600 border-gray-500 text-white'
                        : 'bg-white border-gray-300'
                    } w-full p-2 border rounded`}
                  />
                </div>
                {error && (
                  <div className={`p-2 rounded-md text-sm ${
                    darkMode ? 'bg-red-900 text-red-100' : 'bg-red-100 text-red-700'
                  }`}>
                    {error}
                  </div>
                )}
                <div className="flex justify-end space-x-2">
                  <button
                    onClick={() => setShowSettings(false)}
                    className={`px-4 py-2 border rounded-md ${
                      darkMode 
                        ? 'border-gray-600 hover:bg-gray-600' 
                        : 'border-gray-300 hover:bg-gray-100'
                    } transition-colors`}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={saveSettings}
                    className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Messages Container */}
          <div className={`h-96 overflow-y-auto p-4 ${
            darkMode ? 'bg-gray-800' : 'bg-white'
          }`}>
            {messages.length === 0 ? (
              <div className={`h-full flex flex-col items-center justify-center ${
                darkMode ? 'text-gray-400' : 'text-gray-500'
              }`}>
                <p className="text-lg">Start a conversation with AI</p>
                <p className="text-sm mt-1">Select API provider and enter your message</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-3xl rounded-lg px-4 py-2 ${
                        message.sender === 'user' 
                          ? darkMode
                            ? 'bg-blue-700 text-white rounded-br-none'
                            : 'bg-blue-600 text-white rounded-br-none'
                          : darkMode
                            ? 'bg-gray-700 text-white rounded-bl-none'
                            : 'bg-gray-100 text-gray-800 rounded-bl-none'
                      }`}
                    >
                      <div className="whitespace-pre-wrap">
                        {message.text.split('\n').map((paragraph, i) => (
                          <p key={i}>{paragraph}</p>
                        ))}
                      </div>
                      <div className={`text-right mt-1 text-xs ${
                        message.sender === 'user' 
                          ? darkMode ? 'text-blue-200' : 'text-blue-100'
                          : darkMode ? 'text-gray-400' : 'text-gray-500'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className={`rounded-lg rounded-bl-none px-4 py-2 max-w-xs ${
                  darkMode ? 'bg-gray-700' : 'bg-gray-100'
                }`}>
                  <div className="flex space-x-2 py-2">
                    {[...Array(3)].map((_, i) => (
                      <div 
                        key={i}
                        className={`w-2 h-2 rounded-full animate-bounce ${
                          darkMode ? 'bg-gray-400' : 'bg-gray-500'
                        }`} 
                        style={{ animationDelay: `${i * 150}ms` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className={`border-t p-4 ${
            darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50'
          }`}>
            <div className="flex items-end space-x-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Type your message..."
                disabled={isLoading}
                rows={3}
                className={`flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 resize-none ${
                  darkMode
                    ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-300 focus:ring-blue-500'
                    : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-blue-500'
                }`}
              />
              <button
                onClick={handleSendMessage}
                disabled={!input.trim() || isLoading}
                className={`h-12 w-12 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors flex items-center justify-center ${
                  isLoading || !input.trim()
                    ? darkMode
                      ? 'bg-gray-600 text-gray-400'
                      : 'bg-gray-300 text-gray-500'
                    : 'bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-500'
                } ${
                  darkMode ? 'focus:ring-offset-gray-700' : 'focus:ring-offset-gray-50'
                }`}
              >
                {isLoading ? (
                  <div className="animate-spin">↻</div>
                ) : (
                  '➤'
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const ChatPageWithTheme = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark', !darkMode);
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <ChatPage />
    </ThemeContext.Provider>
  );
};

export default ChatPageWithTheme;