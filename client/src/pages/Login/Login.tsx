import { useState } from 'react';
import Card from '../../components/UI/Card/Card';
import Input from '../../components/UI/Input/Input';
import Button from '../../components/UI/Button/Button';
import styles from './Login.module.scss';
import { Link, useNavigate } from 'react-router-dom';
import { setCurrentUser } from '../../services/auth';
import { authService } from '../../services/authService';

export default function Login() {
  const navigate = useNavigate();

  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');

      const user = await authService.login(login, password);
      setCurrentUser(user);

      navigate('/profile');
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Неверный логин или пароль');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <Card className={styles.card}>
        <h2>Вход</h2>

        <div className={styles.form}>
          <Input
            label="Логин"
            placeholder="Введите логин"
            value={login}
            onChange={(e) => setLogin(e.target.value)}
          />

          <Input
            label="Пароль"
            type="password"
            placeholder="Введите пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <label className={styles.checkbox}>
            <input type="checkbox" />
            <span>Запомнить меня</span>
          </label>

          {error && <div className={styles.error}>{error}</div>}

          <Button onClick={handleLogin}>
            {loading ? 'Вход...' : 'Войти'}
          </Button>

          <Link to="/register" className={styles.link}>
            Нет аккаунта? Зарегистрируйтесь
          </Link>
        </div>
      </Card>
    </div>
  );
}