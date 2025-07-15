import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { ChatMessage, ProviderConfig } from './types';
import { encryptData, decryptData } from './crypto';
import apiService from './apiService';
import { analyzeSentiment, extractKeyTopics } from './nlpService';
import type { State } from './types';
import { Provider } from './types';

type Action =
  | { type: 'SEND_MESSAGE'; payload: ChatMessage }
  | { type: 'RECEIVE_MESSAGE'; payload: ChatMessage }
  | { type: 'EDIT_MESSAGE'; id: string; content: string }
  | { type: 'SET_PROVIDERS'; payload: ProviderConfig[] }
 |   { type: 'SET_CURRENT_PROVIDER'; payload: Provider } // Указываем конкретный тип
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_MESSAGES'; payload: ChatMessage[] };

const initialState: State = {
  messages: [],
  currentProvider: 'openai',
  providers: [],
  availableProviders: ['openai', 'anthropic', 'gemini', 'mistral', 'llama'], // Добавляем доступные провайдеры
  loading: false,
  error: null,
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SEND_MESSAGE':
      return { ...state, messages: [...state.messages, action.payload] };
    case 'RECEIVE_MESSAGE':
      return {
        ...state,
        messages: state.messages.map(msg => 
          msg.id === action.payload.id ? action.payload : msg
        ),
      };
    case 'EDIT_MESSAGE':
      return {
        ...state,
        messages: state.messages.map(msg =>
          msg.id === action.id ? { ...msg, content: action.content } : msg
        ),
      };
    case 'SET_PROVIDERS':
      return { ...state, providers: action.payload };
case 'SET_CURRENT_PROVIDER':
  // Теперь action.payload гарантированно типа Provider
  return { 
    ...state, 
    currentProvider: action.payload 
  };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload };
    case 'SET_MESSAGES':
      return { ...state, messages: action.payload };
    default:
      return state;
  }
}

interface AppContextValue {
  state: State;
  dispatch: React.Dispatch<Action>;
  sendMessage: (content: string) => Promise<void>;
  resendMessage: (id: string) => Promise<void>;
  editMessage: (id: string, content: string) => void;
  updateProviders: (providers: ProviderConfig[]) => void;
  setProvider: (provider: string) => void;
}

const AppContext = createContext<AppContextValue>({
  state: initialState,
  dispatch: () => {
    throw new Error('dispatch function must be overridden');
  },
  sendMessage: async () => {
    throw new Error('sendMessage function must be overridden');
  },
  resendMessage: async () => {
    throw new Error('resendMessage function must be overridden');
  },
  editMessage: () => {
    throw new Error('editMessage function must be overridden');
  },
  updateProviders: () => {
    throw new Error('updateProviders function must be overridden');
  },
  setProvider: () => {
    throw new Error('setProvider function must be overridden');
  },
});

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const savedProviders = localStorage.getItem('aiProviders');
    if (savedProviders) {
      try {
        const providers = JSON.parse(decryptData(savedProviders));
        dispatch({ type: 'SET_PROVIDERS', payload: providers });
      } catch (e) {
        console.error('Failed to load providers:', e);
      }
    }
    
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      try {
        const messages = JSON.parse(decryptData(savedMessages));
        dispatch({ type: 'SET_MESSAGES', payload: messages });
      } catch (e) {
        console.error('Failed to load messages:', e);
      }
    }
  }, []);

  const saveProviders = (providers: ProviderConfig[]) => {
    const encrypted = encryptData(JSON.stringify(providers));
    localStorage.setItem('aiProviders', encrypted);
  };

  const saveMessages = (messages: ChatMessage[]) => {
    const encrypted = encryptData(JSON.stringify(messages));
    localStorage.setItem('chatHistory', encrypted);
  };

const setProvider = (provider: string) => {
  if (!isProvider(provider)) {
    console.error('Invalid provider:', provider);
    return;
  }

  dispatch({ type: 'SET_CURRENT_PROVIDER', payload: provider });
};

  const sendMessage = async (content: string) => {
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content,
      role: 'user',
      provider: state.currentProvider,
      timestamp: new Date(),
    };
    
    dispatch({ type: 'SEND_MESSAGE', payload: userMessage });
    saveMessages([...state.messages, userMessage]);

    const aiMessage: ChatMessage = {
      id: `ai-${Date.now()}`,
      content: '',
      role: 'assistant',
      provider: state.currentProvider,
      timestamp: new Date(),
      status: 'loading',
    };
    
    dispatch({ type: 'SEND_MESSAGE', payload: aiMessage });
    saveMessages([...state.messages, userMessage, aiMessage]);

    try {
      const providerConfig = state.providers.find(
        p => p.id === state.currentProvider
      );
      
      if (!providerConfig) throw new Error('Provider not configured');
      
      dispatch({ type: 'SET_LOADING', payload: true });
      dispatch({ type: 'SET_ERROR', payload: null });
      
      const response = await apiService.sendRequest(
        providerConfig,
        content,
        state.messages
      );
      
      const updatedAiMessage: ChatMessage = {
        ...aiMessage,
        content: response.content,
        status: 'completed',
        sentiment: analyzeSentiment(response.content),
        topics: extractKeyTopics(response.content),
      };
      
      dispatch({ type: 'RECEIVE_MESSAGE', payload: updatedAiMessage });
      saveMessages([...state.messages, userMessage, updatedAiMessage]);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      dispatch({ type: 'SET_ERROR', payload: errorMessage });
      
      const failedMessage: ChatMessage = {
        ...aiMessage,
        content: `Error: ${errorMessage}`,
        status: 'error',
      };
      
      dispatch({ type: 'RECEIVE_MESSAGE', payload: failedMessage });
      saveMessages([...state.messages, userMessage, failedMessage]);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

 const resendMessage = async (id: string) => {
  const message = state.messages.find(m => m.id === id);
  if (!message) return;
  
  dispatch({ type: 'SET_LOADING', payload: true });
  dispatch({ type: 'SET_ERROR', payload: null });
  
  try {
    const providerConfig = state.providers.find(
      p => p.id === state.currentProvider
    );
    
    if (!providerConfig) throw new Error('Provider not configured');
    
    const response = await apiService.sendRequest(
      providerConfig,
      message.content,
      state.messages.filter(m => m.timestamp < message.timestamp)
    );
    
    const updatedMessage: ChatMessage = {
      ...message,
      content: response.content,
      status: 'completed', 
      sentiment: analyzeSentiment(response.content),
      topics: extractKeyTopics(response.content),
    };
    
    dispatch({ type: 'RECEIVE_MESSAGE', payload: updatedMessage });
    // Сохраняем обновленные сообщения
    const updatedMessages = state.messages.map(msg => 
      msg.id === id ? updatedMessage : msg
    );
    saveMessages(updatedMessages);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    dispatch({ type: 'SET_ERROR', payload: errorMessage });
    
    const failedMessage: ChatMessage = {
      ...message,
      content: `Error: ${errorMessage}`,
      status: 'error',
    };
    
    dispatch({ type: 'RECEIVE_MESSAGE', payload: failedMessage });
    // Сохраняем обновленные сообщения
    const updatedMessages = state.messages.map(msg => 
      msg.id === id ? failedMessage : msg
    );
    saveMessages(updatedMessages);
  } finally {
    dispatch({ type: 'SET_LOADING', payload: false });
  }
};
const editMessage = (id: string, content: string) => {
  const messageExists = state.messages.some(msg => msg.id === id);
  if (!messageExists) {
    console.error('Message not found:', id);
    return;
  }

  dispatch({ type: 'EDIT_MESSAGE', id, content });
  
  const updatedMessages = state.messages.map(msg =>
    msg.id === id ? { ...msg, content } : msg
  );
  saveMessages(updatedMessages);
};

const updateProviders = (providers: ProviderConfig[]) => {
  if (!Array.isArray(providers)) {
    console.error('Providers must be an array');
    return;
  }

  // Проверяем, изменились ли провайдеры
  const providersChanged = JSON.stringify(providers) !== JSON.stringify(state.providers);
  if (!providersChanged) return;

  dispatch({ type: 'SET_PROVIDERS', payload: providers });
  saveProviders(providers);
};



function isProvider(value: string): value is Provider {
  return ['openai', 'anthropic', 'gemini', 'mistral', 'llama'].includes(value);
}

const setProviderSafe = (provider: string) => {
  if (isProvider(provider)) {
    setProvider(provider);
  } else {
    console.error('Invalid provider:', provider);
  }
};


  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        sendMessage,
        resendMessage,
        editMessage,
        updateProviders,
        setProvider,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};