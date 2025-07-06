import React, { useState, useEffect } from 'react';
import { supabase } from '../../shared/utils/supabaseClient';
import { useNavigate } from 'react-router-dom';

const UpdatePassword: React.FC = () => {
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      console.log('session data', data, 'session error', error);
      if (!data.session) {
        setMessage('Ссылка недействительна или устарела');
      }
    };
    checkSession();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      setMessage(error.message);
    } else {
      setMessage('✅ Пароль успешно обновлен');
      setTimeout(() => navigate('/login'), 3000);
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-md mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
          Новый пароль
        </h2>
        {message && <p className="mb-4">{message}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            placeholder="Новый пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
            required
          />
          <button
            type="submit"
            className="btn-neutral w-full transition-all duration-300"
          >
            Обновить пароль
          </button>
        </form>
      </div>
    </section>
  );
};

export default UpdatePassword;
