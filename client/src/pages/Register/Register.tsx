import { useState } from 'react';
import Card from '../../components/UI/Card/Card';
import Input from '../../components/UI/Input/Input';
import Button from '../../components/UI/Button/Button';
import styles from './Register.module.scss';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';

export default function Register() {
  const navigate = useNavigate();

  const [userName, setUserName] = useState('');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      if (!userName.trim() || !login.trim() || !password.trim()) {
        setError('Заполните все поля');
        return;
      }

      await authService.register(userName.trim(), login.trim(), password.trim());

      setSuccess('Регистрация прошла успешно');

      setTimeout(() => {
        navigate('/login');
      }, 800);
    } catch (err: any) {
      console.error('REGISTER ERROR:', err);
      setError(err?.message || 'Ошибка регистрации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <Card className={styles.card}>
        <h2>Регистрация</h2>

        <div className={styles.form}>
          <Input
            label="Имя фамилия"
            placeholder="Введите имя и фамилию"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />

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

          {error && <div className={styles.error}>{error}</div>}
          {success && <div className={styles.success}>{success}</div>}

          <Button onClick={handleRegister}>
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </Button>

          <Link to="/login" className={styles.link}>
            Уже есть аккаунт? Войдите
          </Link>
        </div>
      </Card>
    </div>
  );
}