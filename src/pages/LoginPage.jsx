import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../services/api';
import { setUserAuth } from '../services/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ login: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
     
      const data = await login(form);
      setUserAuth(data);

      
      if (data.role === 'client') navigate('/client');
      else if (data.role === 'manager') navigate('/manager');
      else if (data.role === 'admin') navigate('/admin');
      else navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h1>Вход</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            name="login"
            placeholder="Логин"
            value={form.login}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            name="password"
            type="password"
            placeholder="Пароль"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <button type="submit" disabled={loading}>Войти</button>
      </form>
      {error && <div>{error}</div>}
      <div>
        Нет аккаунта? <Link to="/register">Регистрация</Link>
      </div>
    </div>
  );
}
