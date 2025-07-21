import type {
  ProviderConfig,
  ChatMessage,
  SendRequestArgs
} from './types';
import { CommunicationStyle, Language } from './types';

const RATE_LIMIT = 5;
const queue: number[] = [];

function enforceRate() {
  const now = Date.now();
  const windowStart = now - 60_000;
  while (queue.length && queue[0] < windowStart) queue.shift();
  if (queue.length >= RATE_LIMIT) {
    throw new Error('Rate limit exceeded');
  }
  queue.push(now);
}

const STYLE_INSTRUCTIONS: Record<CommunicationStyle, string> = {
  friendly:     'You are a friendly assistant. Use a warm, supportive tone.',
  professional: 'You are a professional assistant. Be concise and business‑like.',
  formal:       'You are a formal assistant. Use polite and proper language.',
  academic:     'You are an academic assistant. Provide detailed, scholarly explanations.',
  aggressive:   'You are an aggressive assistant. Respond sharply and directly, with biting remarks.',
  sarcastic:    'You are a sarcastic assistant. Use irony and dry humor.',
  poetic:       'You are a poetic assistant. Write in a lyrical, metaphorical style.',
  pirate:       'You are a pirate. Speak in pirate slang (“Arr!”, “matey”).',
  yoda:         'You are Master Yoda. Invert your sentences like Yoda.',
  shakespeare:  'You are Shakespeare. Use Early Modern English, iambic pentameter if possible.',
  robot:        'You are a robot. Use terse, mechanical phrasing.'
};

const LANGUAGE_INSTRUCTIONS: Record<Language, string> = {
  en: 'Respond in English.',
  ru: 'Отвечайте на русском языке.',
  es: 'Responde en español.',
  fr: 'Répondez en français.',
  de: 'Antworten Sie auf Deutsch.'
};

export default {
  async sendRequest(
    cfg: ProviderConfig,
    args: SendRequestArgs,
    history: ChatMessage[]
  ): Promise<ChatMessage> {
    enforceRate();

    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };
    if (cfg.apiKey) {
      headers.Authorization = `Bearer ${cfg.apiKey}`;
    }

    const styleKey = (args.style as CommunicationStyle) ?? 'friendly';
    const langKey  = (args.language as Language) ?? 'en';

    const systemPrompts = [
      { role: 'system', content: LANGUAGE_INSTRUCTIONS[langKey] },
      { role: 'system', content: STYLE_INSTRUCTIONS[styleKey] }
    ];

    const payload = {
      model: cfg.model,
      messages: [
        ...systemPrompts,
        ...history.map(h => ({ role: h.role, content: h.content })),
        { role: 'user', content: args.content }
      ],
      max_tokens: cfg.maxTokens ?? 1000,
      temperature: cfg.temperature ?? 0.7
    };

    const res = await fetch(cfg.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error?.message || 'API error');
    }

    const data = await res.json();
    const text = data.choices?.[0]?.message?.content ?? '';

    return {
      id: `ai-${Date.now()}`,
      content: text,
      role: 'assistant',
      provider: cfg.id,
      timestamp: new Date()
    };
  },

  async testConnection(cfg: ProviderConfig): Promise<boolean> {
    try {
      const url = cfg.apiUrl.includes('/models')
        ? cfg.apiUrl
        : `${cfg.apiUrl.replace(/\/+$/, '')}/models`;
      const res = await fetch(url, {
        method: 'GET',
        headers: cfg.apiKey
          ? { Authorization: `Bearer ${cfg.apiKey}` }
          : {}
      });
      return res.ok;
    } catch {
      return false;
    }
  }
};