import React, { useState, useContext } from 'react';
import { AuthContext } from '../../shared/context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
	const [isShow, setIsShow] = useState(true)
	const [isActive,setIsActive] =useState(false)
  const authContext = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await authContext?.login(email, password);
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Ошибка авторизации. Проверьте email или пароль.');
    }
  };

  const handleMagicLink = async () => {
    setError('');
    setMessage('');
    try {
      await authContext?.loginWithMagicLink(email);
      setMessage('📩 Ссылка для входа отправлена. Проверьте ваш email.');
    } catch (err: any) {
      setError(err.message || 'Ошибка при отправке ссылки для входа.');
    }
  };

  return (
    <section className="py-20">
      <div className="max-w-md mx-auto text-[--neutral-darkgray] px-6">
        <h2 className="text-4xl font-bold font-orbitron text-center text-[var(--accent-color)] mb-10">
          Вход
        </h2>

        {message && <p className="text-green-600 mb-4">{message}</p>}
        {error && <p className="text-[var(--accent-hover)] mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-lg border border-[--neutral-lightgray] focus:border-[var(--accent-color)] focus:outline-none"
            required
          />
					<div className={`flex flex-row gap-2 w-full rounded-lg border border-[--neutral-lightgray] ${isActive ? 'border-[var(--accent-color)] outline-none' : ""} `}>

          <input
						onFocus={()=>setIsActive(true)}
            type={isShow ?"password" : "text"}
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
						className='p-3 border-none focus:border-none outline-none'
						/>
						<button onClick={()=>setIsShow(!isShow)}>глазик</button>
						</div>
          <button
            type="submit"
            className="btn-neutral w-full transition-all duration-300"
          >
            Войти
          </button>
        </form>

        <div className="my-6 flex items-center justify-center">
          <span className="h-px w-full bg-gray-300"></span>
          <span className="px-4 text-sm text-gray-500">или</span>
          <span className="h-px w-full bg-gray-300"></span>
        </div>

        <button
          type="button"
          onClick={handleMagicLink}
          className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-teal-500 to-teal-600 text-white font-medium shadow-md hover:from-teal-600 hover:to-teal-700 transition-all duration-300"
        >
          Войти без пароля (по ссылке)
        </button>

        <p className="text-center mt-4 text-[--neutral-darkgray]">
          Нет аккаунта?{' '}
          <Link
            to="/register"
            className="text-[var(--accent-color)] hover:text-[var(--accent-hover)] transition-colors duration-300"
          >
            Зарегистрируйтесь
          </Link>
        </p>

        <p className="text-center mt-2">
          <Link
            to="/reset-password"
            className="text-sm text-[var(--accent-color)] hover:text-[var(--accent-hover)] transition-colors duration-300"
          >
            Забыли пароль?
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;
