import React, { useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface ProfilePanelProps {
  isOpen: boolean;
  toggleProfile: () => void;
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({ isOpen, toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const user = authContext?.user;

  const handleLogout = () => {
    authContext?.logout();
    toggleProfile();
    navigate('/login');
  };

  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Полупрозрачный фон для закрытия при клике вне панели */}
      <div
        className="absolute inset-0 bg-[rgba(0,0,0,0.5)] backdrop-blur-sm"
        onClick={toggleProfile}
      ></div>
      <div className="w-80 bg-glass text-[--neutral-darkgray] h-screen shadow-lg p-6 flex flex-col animate-slide-in">
        {/* Кнопка закрытия */}
        <button
          className="self-end text-[var(--accent-color)] hover:text-[var(--accent-hover)] subtle-glow transition-colors duration-300"
          onClick={toggleProfile}
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold font-orbitron text-[var(--accent-color)] mb-6 subtle-glow">
          Профиль
        </h2>
        <div className="space-y-4">
          <div>
            <p className="text-lg font-semibold">Имя:</p>
            <p>{user.name}</p>
          </div>
          <div>
            <p className="text-lg font-semibold">Email:</p>
            <p>{user.email}</p>
          </div>
          <button
            onClick={handleLogout}
            className="py-3 px-4 w-full transition-all duration-300 hover:text-red-500"
          >
            Выйти
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfilePanel;