import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Statistics.module.scss';
import {
  statsService,
  type StatsResponse,
  type AdminStatsResponse,
} from '../../services/statsService';
import { getCurrentUser } from '../../services/auth';

function formatDate(value: string) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ru-RU');
}

export default function Statistics() {
  const navigate = useNavigate();
  const user = getCurrentUser();
  const isAdmin = Number(user?.id_status) === 1;

  const [stats, setStats] = useState<StatsResponse | null>(null);
  const [adminStats, setAdminStats] = useState<AdminStatsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStats() {
      try {
        setLoading(true);
        setError('');

        if (isAdmin) {
          const data = await statsService.getAdminStats();
          setAdminStats(data);
        } else {
          const data = await statsService.getMyStats();
          setStats(data);
        }
      } catch (err: any) {
        console.error(err);
        setError(err?.message || 'Ошибка загрузки статистики');
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, [isAdmin]);

  const isEmptyUserStats =
    stats &&
    stats.totalBookings === 0 &&
    stats.upcomingBookings === 0 &&
    stats.pastBookings === 0 &&
    stats.recentBookings.length === 0;

  return (
    <section className={styles.page}>
      <div className={styles.top}>
        <div>
          <p className={styles.label}>{isAdmin ? 'Админ-аналитика' : 'Аналитика'}</p>
          <h1 className={styles.title}>Статистика</h1>
        </div>

        <button
          className={styles.backButton}
          onClick={() => navigate(isAdmin ? '/admin' : '/profile')}
        >
          {isAdmin ? 'В админ-панель' : 'Назад в кабинет'}
        </button>
      </div>

      {loading && <div className={styles.message}>Загрузка...</div>}
      {!loading && error && <div className={styles.message}>{error}</div>}

      {!loading && !error && isAdmin && adminStats && (
        <>
          <div className={styles.cards}>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Всего записей</span>
              <strong>{adminStats.totalBookings}</strong>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statLabel}>Всего пользователей</span>
              <strong>{adminStats.totalUsers}</strong>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statLabel}>Всего занятий</span>
              <strong>{adminStats.totalClasses}</strong>
            </div>
          </div>

          <div className={styles.history}>
            <h2 className={styles.historyTitle}>Куда записываются чаще</h2>

            {adminStats.popularClasses.length === 0 ? (
              <div className={styles.empty}>Записей пока нет</div>
            ) : (
              <div className={styles.list}>
                {adminStats.popularClasses.map((item) => (
                  <div key={item.id_class} className={styles.row}>
                    <div>
                      <div className={styles.rowTitle}>{item.name_class}</div>
                      <div className={styles.rowMeta}>
                        {item.type_lesson} · {formatDate(item.class_date)}
                      </div>
                    </div>

                    <div className={styles.rowDate}>
                      Записей: {item.bookings_count}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {!loading && !error && !isAdmin && stats && isEmptyUserStats && (
        <div className={styles.message}>Статистика пока отсутствует</div>
      )}

      {!loading && !error && !isAdmin && stats && !isEmptyUserStats && (
        <>
          <div className={styles.cards}>
            <div className={styles.statCard}>
              <span className={styles.statLabel}>Всего записей</span>
              <strong>{stats.totalBookings}</strong>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statLabel}>Предстоящие</span>
              <strong>{stats.upcomingBookings}</strong>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statLabel}>Прошедшие</span>
              <strong>{stats.pastBookings}</strong>
            </div>

            <div className={styles.statCard}>
              <span className={styles.statLabel}>Открытые занятия</span>
              <strong>{stats.openClasses}</strong>
            </div>
          </div>

          <div className={styles.history}>
            <h2 className={styles.historyTitle}>Последние записи</h2>

            {stats.recentBookings.length === 0 ? (
              <div className={styles.empty}>Записей пока нет</div>
            ) : (
              <div className={styles.list}>
                {stats.recentBookings.map((item) => (
                  <div key={item.id_order} className={styles.row}>
                    <div>
                      <div className={styles.rowTitle}>{item.name_class}</div>
                      <div className={styles.rowMeta}>{item.type_lesson}</div>
                    </div>

                    <div className={styles.rowDate}>{item.class_date}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
}