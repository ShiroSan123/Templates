import React, { useState } from 'react';
import { useAppContext } from './AppContext';

// ---------- helpers ----------
const cardClasses = (dark: boolean) =>
  `p-6 rounded-xl shadow-lg transition-colors ${
    dark
      ? 'bg-gray-800 text-white border border-gray-700'
      : 'bg-gray-50 text-gray-900 border border-gray-200'
  }`;

const inputClasses = (dark: boolean) =>
  `${
    dark
      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-500'
  } w-full p-2 border rounded`;

const buttonClasses = (dark: boolean, active: boolean) =>
  `px-4 py-2 rounded-lg transition-colors ${
    active
      ? 'bg-blue-500 text-white'
      : dark
      ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
      : 'bg-gray-200 hover:bg-gray-300 text-gray-800'
  }`;

const SettingsPage: React.FC = () => {
  const {
    settings,
    toggleDarkMode,
    setLocale,
    setWorkWeek,
    setApiKeys,
  } = useAppContext();

  const [tempSettings, setTempSettings] = useState({
    darkMode: settings.darkMode,
    locale: settings.locale,
    workWeek: settings.workWeek,
    apiKeys: { ...settings.apiKeys },
  });

  const [showApiKey, setShowApiKey] = useState({
    weather: false,
    maps: false,
    payment: false,
  });

  const handleSave = () => {
		if (tempSettings.darkMode !== settings.darkMode) toggleDarkMode(); // ← no arg
		setLocale(tempSettings.locale);
		setWorkWeek(tempSettings.workWeek);
		setApiKeys(tempSettings.apiKeys);
		alert('Настройки сохранены!');
	};
	
  const handleReset = () => {
    setTempSettings({
      darkMode: settings.darkMode,
      locale: 'ru',
      workWeek: 5,
      apiKeys: { weather: '', maps: '', payment: '' },
    });
  };

  const handleApiKeyChange = (key: keyof typeof tempSettings.apiKeys, val: string) => {
    setTempSettings((p) => ({ ...p, apiKeys: { ...p.apiKeys, [key]: val } }));
  };

  const toggleApiKeyVisibility = (k: keyof typeof showApiKey) =>
    setShowApiKey((p) => ({ ...p, [k]: !p[k] }));

  const dark = settings.darkMode;

  return (
    <section className={`py-20 ${dark ? 'bg-gray-900 text-white' : 'bg-white text-gray-900'}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold font-orbitron mb-10">
          Настройки приложения
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Тема оформления */}
          <div className={cardClasses(dark)}>
            <h3 className="text-2xl font-semibold mb-4">Тема оформления</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTempSettings({ ...tempSettings, darkMode: false })}
                className={buttonClasses(dark, !tempSettings.darkMode)}
              >
                Светлая
              </button>
              <button
                onClick={() => setTempSettings({ ...tempSettings, darkMode: true })}
                className={buttonClasses(dark, tempSettings.darkMode)}
              >
                Тёмная
              </button>
            </div>
            {tempSettings.darkMode !== dark && (
              <p className="mt-2 text-sm text-blue-500">
                Изменение темы применится после сохранения настроек
              </p>
            )}
          </div>

          {/* Локализация */}
          <div className={cardClasses(dark)}>
            <h3 className="text-2xl font-semibold mb-4">Язык и регион</h3>
            <select
              value={tempSettings.locale}
              onChange={(e) => setTempSettings({ ...tempSettings, locale: e.target.value })}
              className={inputClasses(dark)}
            >
              <option value="ru">Русский</option>
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
              <option value="fr">Français</option>
              <option value="zh">中文</option>
            </select>
            <p className={`mt-2 text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              Выбранная локаль: {tempSettings.locale}
            </p>
          </div>

          {/* Рабочая неделя */}
          <div className={cardClasses(dark)}>
            <h3 className="text-2xl font-semibold mb-4">Рабочая неделя</h3>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTempSettings({ ...tempSettings, workWeek: 5 })}
                className={buttonClasses(dark, tempSettings.workWeek === 5)}
              >
                5 дней
              </button>
              <button
                onClick={() => setTempSettings({ ...tempSettings, workWeek: 6 })}
                className={buttonClasses(dark, tempSettings.workWeek === 6)}
              >
                6 дней
              </button>
            </div>
            <p className={`mt-2 text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>
              Текущий формат: {tempSettings.workWeek === 5 ? 'Пн-Пт' : 'Пн-Сб'}
            </p>
          </div>

          {/* API-ключи */}
          <div className={`${cardClasses(dark)} md:col-span-2`}>
            <h3 className="text-2xl font-semibold mb-4">API Ключи</h3>
            {(['weather', 'maps', 'payment'] as const).map((key) => (
              <div key={key} className="mb-4">
                <label
                  htmlFor={key}
                  className={`block mb-2 text-sm font-medium ${dark ? 'text-gray-300' : 'text-gray-700'}`}
                >
                  {key === 'weather' && 'Погодный API'}
                  {key === 'maps' && 'Картографический API'}
                  {key === 'payment' && 'Платежный API'}
                </label>
                <div className="relative">
                  <input
                    id={key}
                    type={showApiKey[key] ? 'text' : 'password'}
                    value={tempSettings.apiKeys[key]}
                    onChange={(e) => handleApiKeyChange(key, e.target.value)}
                    className={`${inputClasses(dark)} pr-10`}
                    placeholder={`Введите ключ API для ${key}`}
                  />
                  <button
                    type="button"
                    onClick={() => toggleApiKeyVisibility(key)}
                    className={`absolute right-2 top-2 ${dark ? 'text-gray-400' : 'text-gray-500'}`}
                  >
                    {showApiKey[key] ? '👁' : '🙈'}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Кнопки управления */}
          <div className={`${cardClasses(dark)} md:col-span-2`}>
            <div className="flex justify-end space-x-4">
              <button
                onClick={handleReset}
                className={buttonClasses(dark, false)}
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