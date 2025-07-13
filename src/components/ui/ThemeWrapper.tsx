// components/ThemeWrapper.tsx
import { useEffect } from 'react';
import { useAppContext } from '@/app/AppContext';

export const ThemeWrapper: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const { settings } = useAppContext();
  
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  return (
    <div className="min-h-screen bg-skin-base text-skin-base transition-colors duration-300">
      {children}
    </div>
  );
};