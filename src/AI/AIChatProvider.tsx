import { ProviderConfig } from "./lib/types";

export const defaultProviderConfigs: ProviderConfig[] = [
  {
    id: 'openrouter-mistral',
    name: 'Mistral-7B (OpenRouter · free)',
    apiUrl: 'https://openrouter.ai/api/v1/chat/completions',
    apiKey: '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',
    model: 'mistralai/mistral-7b-instruct:free',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'together-llama3',
    name: 'Llama-3-8B (Together · free)',
    apiUrl: 'https://api.together.xyz/v1/chat/completions',
    apiKey: 'replace-with-your-together-key',
    model: 'meta-llama/Llama-3-8b-chat-hf',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'openrouter-cinematika',
    name: 'Cinematika-7B (OpenRouter · free, RU-friendly)',
    apiUrl: 'https://openrouter.ai/api/v1/chat/completions',
    apiKey: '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',
    model: 'cinematika/ya-chat-7b:free',
    maxTokens: 1500,
    temperature: 0.7,
  },
];