import React, { useState, useContext } from 'react';
import { AuthContext } from '../../shared/context/AuthContext';

const ResetPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const authContext = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      if (!authContext) throw new Error('AuthContext не инициализирован');

      await authContext.resetPassword(email);

      setMessage('📩 Письмо для сброса пароля отправлено. Проверьте почту.');
      setEmail('');
    } catch (err: any) {
      setError(err.message || '❌ Ошибка при отправке запроса. Попробуйте снова.');
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-md mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
          Сброс пароля
        </h2>

        {message && <p className="text-green-600 mb-4">{message}</p>}
        {error && <p className="text-[var(--accent-hover)] mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Введите ваш email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
            required
          />
          <button
            type="submit"
            className="btn-neutral w-full transition-all duration-300"
          >
            Отправить письмо для сброса
          </button>
        </form>
      </div>
    </section>
  );
};

export default ResetPassword;
