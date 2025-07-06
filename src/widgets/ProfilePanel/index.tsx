import React, { useContext } from 'react';
import { AuthContext } from '../../shared/context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface ProfilePanelProps {
  isOpen: boolean;
  toggleProfile: () => void;
}

const ProfilePanel: React.FC<ProfilePanelProps> = ({ toggleProfile }) => {
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();
  const user = authContext?.user;

  const handleLogout = () => {
    authContext?.logout();
    toggleProfile();
    navigate('/login');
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
  );
};

export default ProfilePanel;
