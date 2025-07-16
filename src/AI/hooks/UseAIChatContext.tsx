import { createContext, useContext, useReducer, useEffect } from 'react';
import type { GlobalState, ProviderConfig, ChatMessage } from '../lib/types';
import { FREE_PROVIDERS } from '../lib/providers';
import apiService from '../lib/apiService';
import { encrypt, decrypt } from '../lib/crypto';
import { analyzeSentiment, extractKeyTopics } from '../lib/nlpService';
import { Language } from '../lib/types';
import { CommunicationStyle } from '../lib/types';

const initialState: GlobalState = {
  messages: [],
  currentProvider: FREE_PROVIDERS[0].id,
  providers: FREE_PROVIDERS,
  loading: false,
  error: null,
};

type Action =
  | { type: 'SEND_MESSAGE'; payload: ChatMessage }
  | { type: 'RECEIVE_MESSAGE'; payload: ChatMessage }
  | { type: 'SET_MESSAGES'; payload: ChatMessage[] }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_PROVIDERS'; payload: ProviderConfig[] }
  | { type: 'SET_CURRENT_PROVIDER'; payload: string }
  | { type: 'SET_LANGUAGE'; payload: Language }
  | { type: 'SET_STYLE'; payload: CommunicationStyle };

const reducer = (state: GlobalState, action: Action): GlobalState => {
  switch (action.type) {
    case 'SEND_MESSAGE': return { ...state, messages: [...state.messages, action.payload] };
    case 'RECEIVE_MESSAGE':
      return { ...state, messages: state.messages.map(m => (m.id === action.payload.id ? action.payload : m)) };
    case 'SET_MESSAGES': return { ...state, messages: action.payload };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload };
    case 'SET_PROVIDERS': return { ...state, providers: action.payload };
    case 'SET_CURRENT_PROVIDER': return { ...state, currentProvider: action.payload };
    case 'SET_LANGUAGE': return { ...state, language: action.payload };
    case 'SET_STYLE': return { ...state, style: action.payload };
  }
};
const ChatCtx = createContext<ReturnType<typeof useChat>>(null!);

function useChat() {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      const saved = localStorage.getItem('messages');
      if (saved) {
        try {
          const msgs: ChatMessage[] = JSON.parse(await decrypt(saved));
          dispatch({ type: 'SET_MESSAGES', payload: msgs.map(m => ({ ...m, timestamp: new Date(m.timestamp) })) });
        } catch {}
      }
    })();
  }, []);

  const saveMessages = (msgs: ChatMessage[]) =>
    encrypt(JSON.stringify(msgs)).then(e => localStorage.setItem('messages', e));

  const setLanguage = (language: Language) => {
  dispatch({ type: 'SET_LANGUAGE', payload: language });
};
const setStyle = (style: CommunicationStyle) => {
  dispatch({ type: 'SET_STYLE', payload: style });
};




  const sendMessage = async (content: string) => {
    const userMsg: ChatMessage = { id: crypto.randomUUID(), content, role: 'user', provider: state.currentProvider, timestamp: new Date() };
    dispatch({ type: 'SEND_MESSAGE', payload: userMsg });

    const aiMsg: ChatMessage = { id: crypto.randomUUID(), content: '', role: 'assistant', provider: state.currentProvider, timestamp: new Date(), status: 'loading' };
    dispatch({ type: 'SEND_MESSAGE', payload: aiMsg });
    dispatch({ type: 'SET_LOADING', payload: true });

    try {
      const cfg = state.providers.find(p => p.id === state.currentProvider)!;
      const res = await apiService.sendRequest(cfg, content, state.messages);
      const updated: ChatMessage = {
        ...aiMsg,
        content: res.content,
        status: 'completed',
        sentiment: analyzeSentiment(res.content),
        topics: extractKeyTopics(res.content),
      };
      dispatch({ type: 'RECEIVE_MESSAGE', payload: updated });
    } catch (err: any) {
      const failed: ChatMessage = { ...aiMsg, content: `Error: ${err.message}`, status: 'error' };
      dispatch({ type: 'RECEIVE_MESSAGE', payload: failed });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

	const updateProviders = (providers: ProviderConfig[]) => {
		dispatch({ type: 'SET_PROVIDERS', payload: providers });
		encrypt(JSON.stringify(providers)).then(e =>
			localStorage.setItem('providers', e)
		);
	};

  return { state, dispatch, sendMessage, setLanguage, setStyle, updateProviders };
}

export const AIChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ChatCtx.Provider value={useChat()}>{children}</ChatCtx.Provider>
);

export const useAIChatContext = () => {
  const ctx = useContext(ChatCtx);
  if (!ctx) throw new Error('useAIChatContext must be inside AIChatProvider');
  return ctx;
};

