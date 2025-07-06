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
      setEmailMessage('Email обновлен. Подтвердите новый адрес в письме.');
      setNewEmail('');
    } catch (err: any) {
      setEmailMessage(err.message || 'Ошибка обновления email');
    }
  };

  const handleUpdateName = async () => {
    try {
      const { error } = await supabase.auth.updateUser({
        data: { name: newName },
      });
      if (error) throw error;
      setNameMessage('Имя обновлено');
      setNewName('');
    } catch (err: any) {
      setNameMessage(err.message || 'Ошибка обновления имени');
    }
  };

  const handleResetPassword = async () => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(user?.email || '', {
        redirectTo: 'https://your-domain.com/update-password',
      });
      if (error) throw error;
      setResetMessage('Письмо для сброса пароля отправлено');
    } catch (err: any) {
      setResetMessage(err.message || 'Ошибка при сбросе пароля');
    }
  };

  if (!user) return null;

  return (
    <div className="w-80 border-l border-teal-400/40 bg-glass shadow-lg text-[--neutral-darkgray] h-screen p-6 flex flex-col animate-slide-in-right">
      {/* Кнопка закрытия */}
      <button
        className="self-end text-[var(--accent-color)] hover:text-[var(--accent-hover)] subtle-glow transition-colors duration-300"
        onClick={toggleProfile}
      >
        ✕
      </button>

      <h2 className="text-2xl font-bold font-orbitron text-[var(--accent-color)] mb-6">Профиль</h2>

      <div className="space-y-4">
        <div>
          <p className="text-lg font-semibold">Имя:</p>
          <p>{user.name}</p>
        </div>
        <div>
          <p className="text-lg font-semibold">Email:</p>
          <p>{user.email}</p>
        </div>

        {/* Изменение имени */}
        <div className="space-y-2">
          <input
            type="text"
            placeholder="Новый ник"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="w-full p-2 rounded border border-gray-300"
          />
          <button
            onClick={handleUpdateName}
            className="w-full py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
          >
            Изменить ник
          </button>
          {nameMessage && <p className="text-sm">{nameMessage}</p>}
        </div>

        {/* Изменение email */}
        <div className="space-y-2">
          <input
            type="email"
            placeholder="Новый email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
            className="w-full p-2 rounded border border-gray-300"
          />
          <button
            onClick={handleUpdateEmail}
            className="w-full py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
          >
            Изменить email
          </button>
          {emailMessage && <p className="text-sm">{emailMessage}</p>}
        </div>

        {/* Сброс пароля */}
        <div className="space-y-2">
          <button
            onClick={handleResetPassword}
            className="w-full py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
          >
            Сбросить пароль
          </button>
          {resetMessage && <p className="text-sm">{resetMessage}</p>}
        </div>

        <button
          onClick={handleLogout}
          className="py-3 px-4 w-full transition-all duration-300 hover:text-red-500"
        >
          Выйти
        </button>
      </div>
    </div>
  );
};

export default ProfilePanel;
