import type { ProviderConfig } from './types';

export const FREE_PROVIDERS: ProviderConfig[] = [
  {
    id: 'openrouter-mistral',
    name: 'Mistral-7B (OpenRouter)',
    apiUrl: 'https://openrouter.ai/api/v1/chat/completions',
    apiKey: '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',
    model: 'mistralai/mistral-7b-instruct:free',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'together-llama3',
    name: 'Llama-3-8B (Together)',
    apiUrl: 'https://api.together.xyz/v1/chat/completions',
    apiKey: '71e101882ae942e07f98457b1c6cbcd9e86efce608941cee30eebb0954c0b410',
    model: 'meta-llama/Llama-3-8b-chat-hf',
    maxTokens: 60,
    temperature: 0.7,
  },
  {
    id: 'deepseek-chat',
    name: 'DeepSeek Chat (Free)',
    apiUrl: 'https://api.deepseek.com/v1/chat/completions',
    apiKey: 'sk-766f3e32bb424902ab4615be795e38de',
    model: 'deepseek-chat',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'openrouter-gemini',
    name: 'Gemini Pro (OpenRouter)',
    apiUrl: 'https://openrouter.ai/api/v1/chat/completions',
    apiKey: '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',
    model: 'google/gemini-pro',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'perplexity-sonar',
    name: 'Perplexity Sonar (Free)',
    apiUrl: 'https://api.perplexity.ai/chat/completions',
    apiKey: 'replace-with-your-perplexity-key',
    model: 'sonar-small-chat',
    maxTokens: 1500,
    temperature: 0.7,
  },
];