import React, { useContext, useState } from 'react';
import { AuthContext } from '../../shared/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../shared/utils/supabaseClient';
import { useAppContext } from '@/app/AppContext';

interface ProfilePanelProps {
  isOpen: boolean;
  toggleProfile: () => void;
  darkMode?: boolean;
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({ 
  toggleProfile, 
  darkMode = false 
}) => {
  const authContext = useContext(AuthContext);
  const { settings } = useAppContext();
  const navigate = useNavigate();
  const user = authContext?.user;

  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [nameMessage, setNameMessage] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  // Determine dark mode - prop takes precedence over context
  const currentDarkMode = darkMode ?? settings.darkMode;

  const handleLogout = async () => {
    await authContext?.logout();
    toggleProfile();
    navigate('/login');
  };

  const handleUpdateEmail = async () => {
    try {
      const { error } = await supabase.auth.updateUser({ email: newEmail });
      if (error) throw error;
      setEmailMessage('📧 Email обновлен. Подтвердите новый адрес в письме.');
      setNewEmail('');
    } catch (err: any) {
      setEmailMessage(err.message || '❌ Ошибка обновления email');
    }
  };

  const handleUpdateName = async () => {
    try {
      const { error } = await supabase.auth.updateUser({
        data: { name: newName },
      });
      if (error) throw error;
      setNameMessage('✅ Имя обновлено');
      setNewName('');
    } catch (err: any) {
      setNameMessage(err.message || '❌ Ошибка обновления имени');
    }
  };

  const handleResetPassword = async () => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        user?.email || '', 
        {
          redirectTo: 'https://lory-x5l3.vercel.app/update-password',
        }
      );
      if (error) throw error;
      setResetMessage('📩 Письмо для сброса пароля отправлено');
    } catch (err: any) {
      setResetMessage(err.message || '❌ Ошибка при сбросе пароля');
    }
  };

  if (!user) return null;

  return (
    <div className={`
      w-80 h-screen p-6 flex flex-col animate-slide-in-right
      ${currentDarkMode 
        ? 'bg-gray-800 border-gray-600 text-gray-100' 
        : 'bg-white border-teal-400/40 text-[--neutral-darkgray]'
      }
      border-l shadow-xl
    `}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className={`
          text-2xl font-bold font-orbitron
          ${currentDarkMode ? 'text-teal-400' : 'text-[var(--accent-color)]'}
        `}>
          Профиль
        </h2>
        <button
          onClick={toggleProfile}
          className={`
            transition-colors duration-300 text-xl
            ${currentDarkMode ? 'text-gray-300 hover:text-white' : 'text-[var(--accent-color)] hover:text-[var(--accent-hover)]'}
          `}
        >
          ✕
        </button>
      </div>

      {/* Profile Content */}
      <div className="space-y-6 flex-1 overflow-y-auto">
        {/* User Info */}
        <div>
          <p className={`text-sm font-semibold ${currentDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Имя
          </p>
          <p className="text-lg">{user.name}</p>
        </div>
        <div>
          <p className={`text-sm font-semibold ${currentDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            Email
          </p>
          <p className="text-lg break-all">{user.email}</p>
        </div>

        {/* Name Update */}
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Новый ник"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className={`
              w-full p-2 rounded border focus:outline-none
              ${currentDarkMode 
                ? 'bg-gray-700 border-gray-600 focus:border-teal-400 text-white' 
                : 'border-gray-300 focus:border-[var(--accent-color)]'
              }
            `}
          />
          <button
            onClick={handleUpdateName}
            className={`
              w-full py-2 rounded transition-colors
              ${currentDarkMode 
                ? 'bg-teal-600 hover:bg-teal-500 text-white' 
                : 'bg-teal-400/60 hover:bg-teal-300 text-black'
              }
            `}
          >
            Изменить ник
          </button>
          {nameMessage && (
            <p className={`text-xs ${currentDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {nameMessage}
            </p>
          )}
        </div>

        {/* Email Update */}
        <div className="space-y-2">
          <input
            type="email"
            placeholder="Новый email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className={`
              w-full p-2 rounded border focus:outline-none
              ${currentDarkMode 
                ? 'bg-gray-700 border-gray-600 focus:border-teal-400 text-white' 
                : 'border-gray-300 focus:border-[var(--accent-color)]'
              }
            `}
          />
          <button
            onClick={handleUpdateEmail}
            className={`
              w-full py-2 rounded transition-colors
              ${currentDarkMode 
                ? 'bg-teal-600 hover:bg-teal-500 text-white' 
                : 'bg-teal-400/60 hover:bg-teal-300 text-black'
              }
            `}
          >
            Изменить email
          </button>
          {emailMessage && (
            <p className={`text-xs ${currentDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {emailMessage}
            </p>
          )}
        </div>

        {/* Password Reset */}
        <div className="space-y-2">
          <button
            onClick={handleResetPassword}
            className={`
              w-full py-2 rounded transition-colors
              ${currentDarkMode 
                ? 'bg-yellow-600 hover:bg-yellow-500 text-white' 
                : 'bg-yellow-500 hover:bg-yellow-600 text-white'
              }
            `}
          >
            Сбросить пароль
          </button>
          {resetMessage && (
            <p className={`text-xs ${currentDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              {resetMessage}
            </p>
          )}
        </div>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className={`
          mt-6 py-3 px-4 w-full rounded-3xl transition-all duration-300
          ${currentDarkMode 
            ? 'border border-red-500 text-red-500 hover:bg-red-900/50' 
            : 'border border-red-600 text-red-600 hover:bg-red-600 hover:text-white'
          }
        `}
      >
        Выйти
      </button>
    </div>
  );
};

export default ProfilePanel;