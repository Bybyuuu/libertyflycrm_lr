import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingService, type BookingItem } from '../../services/bookingService';
import { getCurrentUser } from '../../services/auth';
import styles from './MyClasses.module.scss';

function formatDate(value: string) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ru-RU');
}

function formatTime(value: string) {
  if (!value || !value.includes('T')) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function MyClasses() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const user = getCurrentUser();
  const navigate = useNavigate();

  const isAdmin = Number(user?.id_status) === 1;

  async function loadBookings() {
    try {
      setLoading(true);
      setError('');

      if (!user?.id_user) {
        setError('Пользователь не авторизован');
        setBookings([]);
        return;
      }

      const items = await bookingService.getBookings(Number(user.id_user));
      setBookings(items);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка загрузки записей');
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!isAdmin) {
      loadBookings();
    } else {
      setLoading(false);
    }
  }, []);

  async function cancelBooking(id: number) {
    const confirmed = window.confirm('Отменить запись?');
    if (!confirmed) return;

    try {
      setError('');
      await bookingService.cancelBooking(id);
      await loadBookings();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка отмены записи');
    }
  }

  if (isAdmin) {
    return (
      <section className={styles.page}>
        <div className={styles.card}>
          <p className={styles.label}>Раздел недоступен</p>
          <h1 className={styles.title}>Записи</h1>
          <div className={styles.message}>
            Для администратора клиентские записи не отображаются.
          </div>
          <button
            className={styles.cancelButton}
            onClick={() => navigate('/admin')}
          >
            Перейти в админ-панель
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <p className={styles.label}>Мои занятия</p>
        <h1 className={styles.title}>Записи</h1>

        {loading && <div className={styles.message}>Загрузка...</div>}
        {!loading && error && <div className={styles.message}>{error}</div>}

        {!loading && !error && bookings.length === 0 && (
          <div className={styles.message}>Вы пока не записаны на занятия</div>
        )}

        {!loading && !error && bookings.length > 0 && (
          <div className={styles.list}>
            {bookings.map((item) => (
              <div key={item.id_order} className={styles.row}>
                <div>
                  <div className={styles.rowTitle}>{item.name_class}</div>
                  <div className={styles.rowMeta}>{item.type_lesson}</div>
                </div>

                <div className={styles.right}>
                  <div className={styles.rowDate}>
                    {formatDate(item.class_date)} · {formatTime(item.class_date)}
                  </div>

                  <button
                    className={styles.cancelButton}
                    onClick={() => cancelBooking(item.id_order)}
                  >
                    Отменить запись
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}