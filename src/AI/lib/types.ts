
export type ProviderConfig = {
  id: string;
  name: string;
  apiUrl: string;
  apiKey: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
};

export interface SendRequestArgs {
  content: string;
  language?: string;
  style?: string;
  strictLanguage?: boolean;
}

export type ChatMessageStatus = 'loading' | 'completed' | 'error';

export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  provider: string;
  timestamp: Date;
  status?: ChatMessageStatus;
  sentiment?: {
    score: number;
    comparative: number;
    sentiment: string;
  };
  topics?: string[];
}

export type Language = 'en' | 'ru' | 'es' | 'fr' | 'de';
export type CommunicationStyle =
  | 'friendly'
  | 'professional'
  | 'formal'
  | 'academic'
  | 'aggressive'
  | 'sarcastic'
  | 'poetic'
  | 'pirate'
  | 'yoda'
  | 'shakespeare'
  | 'robot';


export interface GlobalState {
  messages: ChatMessage[];
  currentProvider: string;
  providers: ProviderConfig[];
  loading: boolean;
  error: string | null;
  language?: Language;
  style?: CommunicationStyle;
}