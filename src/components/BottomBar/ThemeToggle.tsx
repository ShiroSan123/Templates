// src/components/BottomBar/ThemeToggle.tsx
import { useAppContext } from '@/app/AppContext';
import { MoonIcon, SunIcon } from '@heroicons/react/24/outline';

export const ThemeToggle: React.FC = () => {
  const { settings, toggleDarkMode } = useAppContext();
  return (
    <button
      onClick={toggleDarkMode}
      className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
      title="Сменить тему"
    >
      {settings.darkMode ? (
        <SunIcon className="w-5 h-5 text-yellow-400" />
      ) : (
        <MoonIcon className="w-5 h-5 text-gray-600" />
      )}
    </button>
  );
};