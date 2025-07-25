import React, { useState } from 'react';
import { useAppContext } from '@/app/AppContext';

export const ThemeSpinnerOverlay: React.FC = () => {
  const [visible, setVisible] = useState(false);
	const { settings, toggleDarkMode } = useAppContext();

  window.showThemeSpinner = () => {
    setVisible(true);
    setTimeout(() => setVisible(false), 350);
  };

  if (!visible) return null;
  return (
		<div
			className={`fixed inset-0 z-[9999] flex items-center justify-center
				${settings.darkMode
					? 'bg-gray-900 backdrop-blur-sm'   // мягкий тёмный
					: 'bg-white backdrop-blur-sm'      // мягкий светлый
				}`}
		>
			<div className="w-10 h-10 border-4 border-current border-t-transparent rounded-full animate-spin" />
		</div>
	);
};