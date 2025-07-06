import React, { useContext, useState } from 'react';
import { AuthContext } from '../../shared/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../shared/utils/supabaseClient';

interface ProfilePanelProps {
  isOpen: boolean;
  toggleProfile: () => void;
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({ toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const user = authContext?.user;

  const [newEmail, setNewEmail] = useState('');
  const [newName, setNewName] = useState('');
  const [emailMessage, setEmailMessage] = useState('');
  const [nameMessage, setNameMessage] = useState('');
  const [resetMessage, setResetMessage] = useState('');

  const handleLogout = () => {
    authContext?.logout();
    toggleProfile();
    navigate('/login');
  };

  const handleUpdateEmail = async () => {
    try {
      const { error } = await supabase.auth.updateUser({
        email: newEmail,
      });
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
      const { error } = await supabase.auth.resetPasswordForEmail(user?.email || '', {
        redirectTo: 'https://lory-x5l3.vercel.app/update-password',
      });
      if (error) throw error;
      setResetMessage('📩 Письмо для сброса пароля отправлено');
    } catch (err: any) {
      setResetMessage(err.message || '❌ Ошибка при сбросе пароля');
    }
  };

  if (!user) return null;

  return (
    <div className="w-80 border-l border-teal-400/40 bg-glass shadow-xl text-[--neutral-darkgray] h-screen p-6 flex flex-col animate-slide-in-right">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold font-orbitron text-[var(--accent-color)]">
          Профиль
        </h2>
        <button
          onClick={toggleProfile}
          className="text-[var(--accent-color)] hover:text-[var(--accent-hover)] transition-colors duration-300 text-xl"
        >
          ✕
        </button>
      </div>

      {/* Info */}
      <div className="space-y-6 flex-1 overflow-y-auto">
        <div>
          <p className="text-sm font-semibold text-gray-500">Имя</p>
          <p className="text-lg">{user.name}</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-500">Email</p>
          <p className="text-lg break-all">{user.email}</p>
        </div>

        {/* Изменение имени */}
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Новый ник"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 focus:border-[var(--accent-color)] focus:outline-none"
          />
          <button
            onClick={handleUpdateName}
            className="w-full py-2 bg-teal-400/60 text-black rounded hover:bg-teal-300 transition-colors"
          >
            Изменить ник
          </button>
          {nameMessage && <p className="text-xs text-gray-600">{nameMessage}</p>}
        </div>

        {/* Изменение email */}
        <div className="space-y-2">
          <input
            type="email"
            placeholder="Новый email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="w-full p-2 rounded border border-gray-300 focus:border-[var(--accent-color)] focus:outline-none"
          />
          <button
            onClick={handleUpdateEmail}
            className="w-full py-2 bg-teal-400/60 text-black rounded hover:bg-teal-300 transition-colors"
          >
            Изменить email
          </button>
          {emailMessage && <p className="text-xs text-gray-600">{emailMessage}</p>}
        </div>

        {/* Сброс пароля */}
        <div className="space-y-2">
          <button
            onClick={handleResetPassword}
            className="w-full py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition-colors"
          >
            Сбросить пароль
          </button>
          {resetMessage && <p className="text-xs text-gray-600">{resetMessage}</p>}
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="mt-6 py-3 px-4 w-full text-red-600 border border-red-600 rounded-3xl hover:bg-red-600 hover:text-white transition-all duration-300"
      >
        Выйти
      </button>
    </div>
  );
};

export default ProfilePanel;
