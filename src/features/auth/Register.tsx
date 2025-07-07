import React, { useState, useContext } from 'react';
import { AuthContext } from '../../shared/context/AuthContext';
import { Link } from 'react-router-dom';

const Register: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const authContext = useContext(AuthContext);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authContext?.register(email, password, name);
      setSuccess('Регистрация успешна! Проверьте email для подтверждения.');
      setEmail('');
      setPassword('');
      setName('');
    } catch (err: any) {
      setError(err.message || 'Ошибка регистрации. Попробуйте снова.');
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-md mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
          Регистрация
        </h2>

        {error && <p className="text-[var(--accent-hover)] mb-4">{error}</p>}
        {success && <p className="text-green-600 mb-4">{success}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Имя (ник)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
            required
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
            required
          />
          <button
            type="submit"
            className="btn-neutral w-full transition-all duration-300"
          >
            Зарегистрироваться
          </button>
        </form>

        <p className="text-center mt-4 text-[--neutral-darkgray]">
          Уже есть аккаунт?{' '}
          <Link
            to="/login"
            className="text-[var(--accent-color)] hover:text-[var(--accent-hover)] transition-colors duration-300"
          >
            Авторизуйтесь
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
