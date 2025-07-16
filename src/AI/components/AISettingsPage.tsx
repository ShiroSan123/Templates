// src/components/AISettingsPage.tsx
import React, { useState } from 'react';
import { useAIChatContext } from '@/AI/hooks/UseAIChatContext';
import { ProviderConfig } from '../lib/types';
import apiService from '../lib/apiService';

/* ---------- список шаблонов, которые всегда показываем ---------- */
// src/config/freeProviders.ts
export const TEMPLATES: ProviderConfig[] = [
  {
    id: 'openrouter-mistral',
    name: 'LoryLab',
    apiUrl: 'https://openrouter.ai/api/v1/chat/completions',
    apiKey: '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', // <- your key
    model: 'mistralai/mistral-7b-instruct:free',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'together-llama3',
    name: 'Llama-3-8B (Together, free)',
    apiUrl: 'https://api.together.xyz/v1/chat/completions',
    apiKey: 'xxxxxxxxxxxxxxxxxxxxxxxx', // <- your key
    model: 'meta-llama/Llama-3-8b-chat-hf',
    maxTokens: 1500,
    temperature: 0.7,
  },
  {
    id: 'hf-dialogpt',
    name: 'DialoGPT (HuggingFace, free)',
    apiUrl: 'https://api-inference.huggingface.co/models/microsoft/DialoGPT-medium',
    apiKey: 'hf_xxxxxxxxxxxxxxxx', // <- your token
    model: 'microsoft/DialoGPT-medium',
    maxTokens: 512,
    temperature: 0.8,
  },
];

const AISettingsPage: React.FC = () => {
  const { state, updateProviders } = useAIChatContext();

  /* ---------- объединяем: пользовательские + шаблоны ---------- */
  const providers = [
    ...state.providers.filter(p => !TEMPLATES.some(t => t.id === p.id)), // пользовательские
    ...TEMPLATES,                                                       // шаблоны
  ];

  const [newProvider, setNewProvider] = useState<ProviderConfig>({
    id: '',
    name: '',
    apiUrl: '',
    apiKey: '',
    model: 'default',
    maxTokens: 1000,
    temperature: 0.7,
  });
  const [testStatus, setTestStatus] = useState<Record<string, 'testing' | 'success' | 'error'>>({});

  /* ---------- helpers ---------- */
  const isTemplate = (id: string) => TEMPLATES.some(t => t.id === id);

  const handleAddProvider = () => {
    if (!newProvider.id || !newProvider.apiUrl) return;
    const updated = [...state.providers.filter(p => p.id !== newProvider.id), newProvider];
    updateProviders(updated);
    setNewProvider({ id: '', name: '', apiUrl: '', apiKey: '', model: 'default', maxTokens: 1000, temperature: 0.7 });
  };

  const handleDeleteProvider = (id: string) => {
    if (isTemplate(id)) return; // шаблоны не трогаем
    const updated = state.providers.filter(p => p.id !== id);
    updateProviders(updated);
  };

  const handleTestProvider = async (id: string) => {
    const provider = providers.find(p => p.id === id);
    if (!provider) return;
    setTestStatus(prev => ({ ...prev, [id]: 'testing' }));
    try {
      const ok = await apiService.testConnection(provider);
      setTestStatus(prev => ({ ...prev, [id]: ok ? 'success' : 'error' }));
    } catch {
      setTestStatus(prev => ({ ...prev, [id]: 'error' }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Настройки ИИ-провайдеров</h1>

      {/* === Добавить провайдера === */}
      <section className="mb-8 p-6 bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Добавить провайдера</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Идентификатор</label>
            <input
              type="text"
              value={newProvider.id}
              onChange={e => setNewProvider({ ...newProvider, id: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="my-provider"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Название</label>
            <input
              type="text"
              value={newProvider.name}
              onChange={e => setNewProvider({ ...newProvider, name: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="Local Llama"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">API URL</label>
            <input
              type="text"
              value={newProvider.apiUrl}
              onChange={e => setNewProvider({ ...newProvider, apiUrl: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="https://localhost:8080/v1/chat/completions"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">API Ключ</label>
            <input
              type="password"
              value={newProvider.apiKey}
              onChange={e => setNewProvider({ ...newProvider, apiKey: e.target.value })}
              className="w-full border rounded p-2"
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={handleAddProvider}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Добавить
          </button>
        </div>
      </section>

      {/* === Список провайдеров === */}
      <section>
        <h2 className="text-xl font-semibold mb-4">Провайдеры</h2>
        <div className="space-y-4">
          {providers.map(p => {
            const template = isTemplate(p.id);
            return (
              <div key={p.id} className="p-4 bg-white rounded-lg shadow flex justify-between">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    {p.name}
                    {template && (
                      <span className="text-xs bg-gray-200 text-gray-700 px-2 py-0.5 rounded">
                        Шаблон
                      </span>
                    )}
                    {p.name.includes('VPN') && (
                      <span className="text-xs bg-amber-200 text-amber-800 px-2 py-0.5 rounded">
                        VPN
                      </span>
                    )}
                  </h3>
                  <p className="text-sm text-gray-600 break-all">URL: {p.apiUrl}</p>
                  <p className="text-sm text-gray-600">Модель: {p.model}</p>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleTestProvider(p.id)}
                    disabled={testStatus[p.id] === 'testing'}
                    className={`px-3 py-1 rounded text-sm ${
                      testStatus[p.id] === 'testing'
                        ? 'bg-gray-300'
                        : testStatus[p.id] === 'success'
                        ? 'bg-green-500 text-white'
                        : testStatus[p.id] === 'error'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-200'
                    }`}
                  >
                    {testStatus[p.id] === 'testing'
                      ? '...'
                      : testStatus[p.id] === 'success'
                      ? 'OK'
                      : testStatus[p.id] === 'error'
                      ? 'ERR'
                      : 'Проверить'}
                  </button>

                  {!template && (
                    <button
                      onClick={() => handleDeleteProvider(p.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Удалить
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

export default AISettingsPage;