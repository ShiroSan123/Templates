export type ProviderConfig = {
  id: string;
  name: string;
  apiUrl: string;
  apiKey: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
};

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

export interface GlobalState {
  messages: ChatMessage[];
  currentProvider: string;
  providers: ProviderConfig[];
  loading: boolean;
  error: string | null;
}