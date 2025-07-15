// src/pages/AISettingsPage.tsx
import React, { useState, useEffect } from 'react';
import { useAppContext } from './AppContext';
import { ProviderConfig } from './types';
import apiService from './apiService';

const AISettingsPage = () => {
  const { state, updateProviders } = useAppContext();
  const [providers, setProviders] = useState<ProviderConfig[]>(state.providers);
  const [newProvider, setNewProvider] = useState<ProviderConfig>({
    id: '',
    name: '',
    apiUrl: '',
    apiKey: '',
    model: 'default',
    maxTokens: 1000,
    temperature: 0.7,
  });
  const [testStatus, setTestStatus] = useState<Record<string, string>>({});

  useEffect(() => {
    setProviders(state.providers);
  }, [state.providers]);

  const handleAddProvider = () => {
    if (!newProvider.id || !newProvider.apiUrl) return;
    
    const updatedProviders = [
      ...providers.filter(p => p.id !== newProvider.id),
      newProvider,
    ];
    
    setProviders(updatedProviders);
    setNewProvider({
      id: '',
      name: '',
      apiUrl: '',
      apiKey: '',
      model: 'default',
      maxTokens: 1000,
      temperature: 0.7,
    });
  };

  const handleDeleteProvider = (id: string) => {
    const updatedProviders = providers.filter(p => p.id !== id);
    setProviders(updatedProviders);
  };

  const handleTestProvider = async (id: string) => {
    const provider = providers.find(p => p.id === id);
    if (!provider) return;
    
    setTestStatus(prev => ({ ...prev, [id]: 'testing' }));
    
    try {
      const isConnected = await apiService.testConnection(provider);
      setTestStatus(prev => ({
        ...prev,
        [id]: isConnected ? 'success' : 'error',
      }));
    } catch {
      setTestStatus(prev => ({ ...prev, [id]: 'error' }));
    }
  };

  const handleSave = () => {
    updateProviders(providers);
    alert('Настройки сохранены!');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Настройки ИИ-провайдеров</h1>
      
      <div className="mb-8 p-6 bg-white rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Добавить нового провайдера</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Идентификатор</label>
            <input
              type="text"
              value={newProvider.id}
              onChange={(e) => setNewProvider({ ...newProvider, id: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="openai"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Название</label>
            <input
              type="text"
              value={newProvider.name}
              onChange={(e) => setNewProvider({ ...newProvider, name: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="OpenAI"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">API URL</label>
            <input
              type="text"
              value={newProvider.apiUrl}
              onChange={(e) => setNewProvider({ ...newProvider, apiUrl: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="https://api.openai.com/v1/chat/completions"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">API Ключ</label>
            <input
              type="password"
              value={newProvider.apiKey}
              onChange={(e) => setNewProvider({ ...newProvider, apiKey: e.target.value })}
              className="w-full border rounded p-2"
              placeholder="sk-...1234"
            />
          </div>
        </div>
        <div className="flex justify-end mt-4">
          <button
            onClick={handleAddProvider}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Добавить провайдера
          </button>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Список провайдеров</h2>
        <div className="space-y-4">
          {providers.map(provider => (
            <div key={provider.id} className="p-4 bg-white rounded-lg shadow">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">{provider.name} ({provider.id})</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    URL: {provider.apiUrl}
                  </p>
                  <p className="text-sm text-gray-600">
                    Модель: {provider.model}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleTestProvider(provider.id)}
                    className={`px-3 py-1 rounded ${
                      testStatus[provider.id] === 'testing'
                        ? 'bg-gray-300'
                        : testStatus[provider.id] === 'success'
                        ? 'bg-green-500 text-white'
                        : testStatus[provider.id] === 'error'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-200'
                    }`}
                    disabled={testStatus[provider.id] === 'testing'}
                  >
                    {testStatus[provider.id] === 'testing'
                      ? 'Проверка...'
                      : testStatus[provider.id] === 'success'
                      ? 'Успешно'
                      : testStatus[provider.id] === 'error'
                      ? 'Ошибка'
                      : 'Проверить'}
                  </button>
                  <button
                    onClick={() => handleDeleteProvider(provider.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Удалить
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-6 py-2 rounded-lg"
        >
          Сохранить настройки
        </button>
      </div>
    </div>
  );
};

export default AISettingsPage;