import React, { useState, useEffect } from 'react';
import { useAppContext } from './AppContext';

const SettingsPage: React.FC = () => {
  const { 
    settings, 
    toggleDarkMode, 
    setLocale, 
    setWorkWeek,
    setApiKeys
  } = useAppContext();

  const [tempSettings, setTempSettings] = useState({
    darkMode: settings.darkMode,
    locale: settings.locale,
    workWeek: settings.workWeek,
    apiKeys: {...settings.apiKeys}
  });

  const [showApiKey, setShowApiKey] = useState({
    weather: false,
    maps: false,
    payment: false
  });

  // Текущая активная тема (не меняется до сохранения)
  const [currentTheme, setCurrentTheme] = useState(settings.darkMode);

  // Применяем тему при загрузке
  useEffect(() => {
    document.documentElement.classList.toggle('dark', currentTheme);
  }, [currentTheme]);

  const handleSave = () => {
    // Применяем изменения только при сохранении
    if (tempSettings.darkMode !== settings.darkMode) {
      toggleDarkMode();
      setCurrentTheme(tempSettings.darkMode);
    }
    setLocale(tempSettings.locale);
    setWorkWeek(tempSettings.workWeek);
    setApiKeys(tempSettings.apiKeys);
    alert('Настройки сохранены!');
  };

  const handleReset = () => {
    setTempSettings({
      darkMode: settings.darkMode, // Возвращаем текущую тему
      locale: 'ru',
      workWeek: 5,
      apiKeys: {
        weather: '',
        maps: '',
        payment: ''
      }
    });
  };

  const handleApiKeyChange = (keyType: string, value: string) => {
    setTempSettings(prev => ({
      ...prev,
      apiKeys: {
        ...prev.apiKeys,
        [keyType]: value
      }
    }));
  };

  const toggleApiKeyVisibility = (keyType: keyof typeof showApiKey) => {
    setShowApiKey(prev => ({
      ...prev,
      [keyType]: !prev[keyType]
    }));
  };

  return (
    <section className={`py-20 ${currentTheme ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold font-orbitron mb-10">
          Настройки приложения
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Темная тема */}
          <div className={`p-6 rounded-xl shadow-lg ${currentTheme ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <h3 className="text-2xl font-semibold mb-4">Тема оформления</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTempSettings({...tempSettings, darkMode: false})}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  !tempSettings.darkMode 
                    ? 'bg-blue-500 text-white' 
                    : currentTheme 
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                Светлая
              </button>
              <button
                onClick={() => setTempSettings({...tempSettings, darkMode: true})}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  tempSettings.darkMode 
                    ? 'bg-blue-500 text-white' 
                    : currentTheme 
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                Тёмная
              </button>
            </div>
            {tempSettings.darkMode !== settings.darkMode && (
              <p className="mt-2 text-sm text-blue-500">
                Изменение темы применится после сохранения настроек
              </p>
            )}
          </div>

          {/* Локализация */}
          <div className={`p-6 rounded-xl shadow-lg ${currentTheme ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <h3 className="text-2xl font-semibold mb-4">Язык и регион</h3>
            <select
              value={tempSettings.locale}
              onChange={(e) => setTempSettings({...tempSettings, locale: e.target.value})}
              className={`w-full p-2 border rounded ${
                currentTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300 text-gray-800'
              }`}
            >
              <option value="ru">Русский</option>
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
              <option value="fr">Français</option>
              <option value="zh">中文</option>
            </select>
            <p className={`mt-2 text-sm ${currentTheme ? 'text-gray-400' : 'text-gray-500'}`}>
              Выбранная локаль: {tempSettings.locale}
            </p>
          </div>

          {/* Рабочая неделя */}
          <div className={`p-6 rounded-xl shadow-lg ${currentTheme ? 'bg-gray-800' : 'bg-gray-50'}`}>
            <h3 className="text-2xl font-semibold mb-4">Рабочая неделя</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTempSettings({...tempSettings, workWeek: 5})}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  tempSettings.workWeek === 5 
                    ? 'bg-blue-500 text-white' 
                    : currentTheme 
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                5 дней
              </button>
              <button
                onClick={() => setTempSettings({...tempSettings, workWeek: 6})}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  tempSettings.workWeek === 6 
                    ? 'bg-blue-500 text-white' 
                    : currentTheme 
                      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                6 дней
              </button>
            </div>
            <p className={`mt-2 text-sm ${currentTheme ? 'text-gray-400' : 'text-gray-500'}`}>
              Текущий формат: {tempSettings.workWeek === 5 ? 'Пн-Пт' : 'Пн-Сб'}
            </p>
          </div>

          {/* API Keys Section */}
          <div className={`p-6 rounded-xl shadow-lg ${currentTheme ? 'bg-gray-800' : 'bg-gray-50'} md:col-span-2`}>
            <h3 className="text-2xl font-semibold mb-4">API Ключи</h3>
            
            <div className="space-y-6">
              {/* Weather API Key */}
              <div>
                <label htmlFor="weather-api" className={`block mb-2 text-sm font-medium ${currentTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                  Погодный API
                </label>
                <div className="relative">
                  <input
                    id="weather-api"
                    type={showApiKey.weather ? "text" : "password"}
                    value={tempSettings.apiKeys.weather}
                    onChange={(e) => handleApiKeyChange('weather', e.target.value)}
                    className={`w-full p-2 pr-10 border rounded ${
                      currentTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                    }`}
                    placeholder="Введите ключ API для погоды"
                  />
                  <button
                    type="button"
                    onClick={() => toggleApiKeyVisibility('weather')}
                    className={`absolute right-2 top-2 ${currentTheme ? 'text-gray-400' : 'text-gray-500'}`}
                  >
                    {showApiKey.weather ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Maps API Key */}
              <div>
                <label htmlFor="maps-api" className={`block mb-2 text-sm font-medium ${currentTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                  Картографический API
                </label>
                <div className="relative">
                  <input
                    id="maps-api"
                    type={showApiKey.maps ? "text" : "password"}
                    value={tempSettings.apiKeys.maps}
                    onChange={(e) => handleApiKeyChange('maps', e.target.value)}
                    className={`w-full p-2 pr-10 border rounded ${
                      currentTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                    }`}
                    placeholder="Введите ключ API для карт"
                  />
                  <button
                    type="button"
                    onClick={() => toggleApiKeyVisibility('maps')}
                    className={`absolute right-2 top-2 ${currentTheme ? 'text-gray-400' : 'text-gray-500'}`}
                  >
                    {showApiKey.maps ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Payment API Key */}
              <div>
                <label htmlFor="payment-api" className={`block mb-2 text-sm font-medium ${currentTheme ? 'text-gray-300' : 'text-gray-700'}`}>
                  Платежный API
                </label>
                <div className="relative">
                  <input
                    id="payment-api"
                    type={showApiKey.payment ? "text" : "password"}
                    value={tempSettings.apiKeys.payment}
                    onChange={(e) => handleApiKeyChange('payment', e.target.value)}
                    className={`w-full p-2 pr-10 border rounded ${
                      currentTheme ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300'
                    }`}
                    placeholder="Введите ключ API для платежей"
                  />
                  <button
                    type="button"
                    onClick={() => toggleApiKeyVisibility('payment')}
                    className={`absolute right-2 top-2 ${currentTheme ? 'text-gray-400' : 'text-gray-500'}`}
                  >
                    {showApiKey.payment ? (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M3.707 2.293a1 1 0 00-1.414 1.414l14 14a1 1 0 001.414-1.414l-1.473-1.473A10.014 10.014 0 0019.542 10C18.268 5.943 14.478 3 10 3a9.958 9.958 0 00-4.512 1.074l-1.78-1.781zm4.261 4.26l1.514 1.515a2.003 2.003 0 012.45 2.45l1.514 1.514a4 4 0 00-5.478-5.478z" clipRule="evenodd" />
                        <path d="M12.454 16.697L9.75 13.992a4 4 0 01-3.742-3.741L2.335 6.578A9.98 9.98 0 00.458 10c1.274 4.057 5.065 7 9.542 7 .847 0 1.669-.105 2.454-.303z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Кнопки управления */}
          <div className={`p-6 rounded-xl shadow-lg ${currentTheme ? 'bg-gray-800' : 'bg-gray-50'} md:col-span-2`}>
            <div className="flex justify-end space-x-4">
              <button
                onClick={handleReset}
                className={`px-6 py-3 rounded-lg transition-colors font-medium ${
                  currentTheme 
                    ? 'bg-gray-700 hover:bg-gray-600 text-gray-300' 
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                }`}
              >
                Сбросить
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium"
              >
                Сохранить настройки
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SettingsPage;