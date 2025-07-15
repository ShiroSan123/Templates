// src/services/apiService.ts
import { ProviderConfig, ChatMessage } from './types';

const API_RATE_LIMIT = 5; // Макс. запросов в минуту
const requestQueue: number[] = [];

const enforceRateLimit = () => {
  const now = Date.now();
  const windowStart = now - 60 * 1000;
  
  // Удаляем старые запросы
  while (requestQueue.length > 0 && requestQueue[0] < windowStart) {
    requestQueue.shift();
  }
  
  // Проверяем лимит
  if (requestQueue.length >= API_RATE_LIMIT) {
    throw new Error('Rate limit exceeded');
  }
  
  requestQueue.push(now);
};

export default {
  async sendRequest(
    providerConfig: ProviderConfig,
    content: string,
    history: ChatMessage[]
  ): Promise<ChatMessage> {
    try {
      enforceRateLimit();
      
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      
      if (providerConfig.apiKey) {
        headers['Authorization'] = `Bearer ${providerConfig.apiKey}`;
      }
      
      const payload = {
        model: providerConfig.model,
        messages: [
          ...history.map(msg => ({
            role: msg.role,
            content: msg.content,
          })),
          { role: 'user', content },
        ],
        max_tokens: providerConfig.maxTokens || 1000,
        temperature: providerConfig.temperature || 0.7,
      };
      
      const response = await fetch(providerConfig.apiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'API request failed');
      }
      
      const responseData = await response.json();
      
      return {
        id: `ai-${Date.now()}`,
        content: responseData.choices?.[0]?.message?.content || '',
        role: 'assistant',
        provider: providerConfig.id,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('API request error:', error);
      throw error;
    }
  },
  
  async testConnection(providerConfig: ProviderConfig): Promise<boolean> {
    try {
      const response = await fetch(`${providerConfig.apiUrl}/models`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${providerConfig.apiKey}`,
        },
      });
      
      return response.ok;
    } catch (error) {
      return false;
    }
  },
};