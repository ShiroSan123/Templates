import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';

type ApiKeys = {
  weather: string;
  maps: string;
  payment: string;
};

type AppSettings = {
  darkMode: boolean;
  locale: string;
  workWeek: number;
  apiKeys: ApiKeys;
};

type AppContextType = {
  settings: AppSettings;
  toggleDarkMode: () => void;
  setLocale: (locale: string) => void;
  setWorkWeek: (days: number) => void;
  setApiKeys: (keys: ApiKeys) => void;
};

const defaultSettings: AppSettings = {
  darkMode: false,
  locale: 'ru',
  workWeek: 5,
  apiKeys: {
    weather: '',
    maps: '',
    payment: ''
  }
};

const AppContext = createContext<AppContextType>({
  settings: defaultSettings,
  toggleDarkMode: () => {},
  setLocale: () => {},
  setWorkWeek: () => {},
  setApiKeys: () => {}
});

export const AppProvider: React.FC<{children: ReactNode}> = ({ children }) => {
  const [settings, setSettings] = useState<AppSettings>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('appSettings');
      return saved ? JSON.parse(saved) : defaultSettings;
    }
    return defaultSettings;
  });

  useEffect(() => {
    // Сохраняем настройки
    localStorage.setItem('appSettings', JSON.stringify(settings));
    
    // Применяем класс темы к корневому элементу
    const root = document.documentElement;
    if (settings.darkMode) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
    
    // Устанавливаем атрибут lang
    root.lang = settings.locale;
  }, [settings]);

  const toggleDarkMode = () => {
    setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const setLocale = (locale: string) => {
    setSettings(prev => ({ ...prev, locale }));
  };

  const setWorkWeek = (workWeek: number) => {
    setSettings(prev => ({ ...prev, workWeek }));
  };

  const setApiKeys = (apiKeys: ApiKeys) => {
    setSettings(prev => ({ ...prev, apiKeys }));
  };

  return (
    <AppContext.Provider value={{ 
      settings, 
      toggleDarkMode, 
      setLocale, 
      setWorkWeek,
      setApiKeys
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);