import React, { useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

interface RegisterProps {
  tags?: string[];
}

const Register: React.FC<RegisterProps> = ({ tags = [] }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await authContext?.register(email, password, name);
      navigate('/');
    } catch (err) {
      setError('Ошибка регистрации. Попробуйте снова.');
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-md mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10 subtle-glow">
          Регистрация
        </h2>
        {error && <p className="text-[var(--accent-hover)] mb-4">{error}</p>}
        <div className="space-y-4">
          <input
            type="text"
            placeholder="Имя (ник)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
          />
          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
          />
          <button
            onClick={handleSubmit}
            className="btn-neutral w-full transition-all duration-300"
          >
            Зарегистрироваться
          </button>
        </div>
      </div>
    </section>
  );
};

export default Register;