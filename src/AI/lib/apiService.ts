import type { ProviderConfig, ChatMessage } from './types';

const RATE_LIMIT = 5;
const queue: number[] = [];

const enforceRate = () => {
  const now = Date.now();
  const windowStart = now - 60_000;
  while (queue.length && queue[0] < windowStart) queue.shift();
  if (queue.length >= RATE_LIMIT) throw new Error('Rate limit exceeded');
  queue.push(now);
};

export default {
  async sendRequest(
    cfg: ProviderConfig,
    content: string,
    history: ChatMessage[]
  ): Promise<ChatMessage> {
    enforceRate();
    const headers: Record<string, string> = { 'Content-Type': 'application/json' };
    if (cfg.apiKey) headers.Authorization = `Bearer ${cfg.apiKey}`;

    const res = await fetch(cfg.apiUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: cfg.model,
        messages: [...history.map(h => ({ role: h.role, content: h.content })), { role: 'user', content }],
        max_tokens: cfg.maxTokens ?? 1000,
        temperature: cfg.temperature ?? 0.7,
      }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error?.message || 'API error');
    }
    const data = await res.json();
    return {
      id: `ai-${Date.now()}`,
      content: data.choices?.[0]?.message?.content ?? '',
      role: 'assistant',
      provider: cfg.id,
      timestamp: new Date(),
    };
  },

  async testConnection(cfg: ProviderConfig): Promise<boolean> {
    try {
      const url = cfg.apiUrl.includes('/models') ? cfg.apiUrl : `${cfg.apiUrl}/models`;
      const res = await fetch(url, {
        method: 'GET',
        headers: cfg.apiKey ? { Authorization: `Bearer ${cfg.apiKey}` } : {},
      });
      return res.ok;
    } catch {
      return false;
    }
  },
};