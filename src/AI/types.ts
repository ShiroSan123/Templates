// src/types.ts
export type ProviderConfig = {
  id: string;
  name: string;
  apiUrl: string;
  apiKey: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
};

export type ChatMessageStatus = 'loading' | 'completed' | 'error' | undefined;
export type Provider = 'openai' | 'anthropic' | 'gemini' | 'mistral' | 'llama';

export interface State {
  messages: ChatMessage[];
  providers: ProviderConfig[];
  loading: boolean;
  error: string | null;
  currentProvider: Provider;
  availableProviders: Provider[];
};



export type ChatMessage = {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  provider: string;
  timestamp: Date;
  status?: ChatMessageStatus;  // Only these specific values allowed
  sentiment?: {
    score: number;
    comparative: number;
    sentiment: string;
  };
  topics?: string[];
};

export type SentimentData = {
  score: number;
  comparative: number;
  sentiment: string;
};