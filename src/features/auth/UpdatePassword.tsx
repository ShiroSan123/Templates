import React, { useState, useEffect } from 'react';
import { supabase } from '../../shared/utils/supabaseClient';
import { useNavigate } from 'react-router-dom';

const UpdatePassword: React.FC = () => {
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Проверяем сессию при загрузке
    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      console.log('session data', data, 'session error', error);
    };
    checkSession();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('');

    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage('Пароль успешно обновлён!');
      setTimeout(() => navigate('/login'), 2000);
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-md mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-3xl font-bold mb-6">Новый пароль</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Введите новый пароль"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
          />
          <button
            type="submit"
            className="btn-neutral w-full transition-all duration-300"
          >
            Обновить пароль
          </button>
        </form>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </section>
  );
};

export default UpdatePassword;
