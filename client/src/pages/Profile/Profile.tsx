import { useNavigate } from 'react-router-dom';
import styles from './Profile.module.scss';
import { clearAuth, getCurrentUser } from '../../services/auth';

export default function Profile() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const isAdmin = Number(user?.id_status) === 1;

  const handleLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <div className={styles.top}>
          <div>
            <p className={styles.label}>Личный кабинет</p>

            <h1 className={styles.name}>
              {user?.user_name || user?.login || 'Пользователь'}
            </h1>

            <p className={styles.subtext}>
              {isAdmin
                ? 'Управление системой и просмотр статистики'
                : 'Управление записями и просмотр статистики'}
            </p>
          </div>

          <div className={styles.badge}>
            {user?.login || 'guest'}
          </div>
        </div>

        <div className={styles.actions}>
          {!isAdmin && (
            <button
              className={styles.secondaryButton}
              onClick={() => navigate('/bookings')}
            >
              Мои занятия
            </button>
          )}

          <button
            className={styles.secondaryButton}
            onClick={() => navigate('/statistics')}
          >
            Статистика
          </button>

          {isAdmin && (
            <button
              className={styles.secondaryButton}
              onClick={() => navigate('/admin')}
            >
              Админ-панель
            </button>
          )}

          <button
            className={styles.primaryButton}
            onClick={handleLogout}
          >
            Выйти
          </button>
        </div>
      </div>
    </section>
  );
}