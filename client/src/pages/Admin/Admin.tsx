import { useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { getCurrentUser } from '../../services/auth';
import { adminService } from '../../services/adminService';
import type { AdminUser } from '../../services/adminService';
import { statsService, type AdminStatsResponse } from '../../services/statsService';
import ClassStatsModal from '../../modals/ClassStatsModal/ClassStatsModal';
import styles from './Admin.module.scss';

const roleMap: Record<number, string> = {
  1: 'Админ',
  2: 'Менеджер',
  3: 'Преподаватель',
  4: 'Пользователь',
};

const roleOptions = [
  { id_status: 2, label: 'Менеджер' },
  { id_status: 3, label: 'Преподаватель' },
  { id_status: 4, label: 'Пользователь' },
];

function formatDate(value: string) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString('ru-RU');
}

export default function Admin() {
  const currentUser = getCurrentUser();

  if (!currentUser || Number(currentUser.id_status) !== 1) {
    return <Navigate to="/home" replace />;
  }

  const [tab, setTab] = useState<'users' | 'stats'>('users');
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [adminStats, setAdminStats] = useState<AdminStatsResponse | null>(null);
  const [filterBy, setFilterBy] = useState('Все');
  const [activeMenuId, setActiveMenuId] = useState<number | null>(null);
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);
  const [error, setError] = useState('');
  const [selectedStatsClassId, setSelectedStatsClassId] = useState<number | null>(null);
  const [statsModalOpen, setStatsModalOpen] = useState(false);

  const loadUsers = async () => {
    try {
      setLoadingUsers(true);
      setError('');
      const data = await adminService.getUsers();
      setUsers(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка загрузки пользователей');
    } finally {
      setLoadingUsers(false);
    }
  };

  const loadStats = async () => {
    try {
      setLoadingStats(true);
      setError('');
      const data = await statsService.getAdminStats();
      setAdminStats(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка загрузки статистики');
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    loadUsers();
    loadStats();
  }, []);

  const handleRoleChange = async (id_user: number, id_status: number) => {
    try {
      await adminService.updateRole(id_user, id_status);
      await loadUsers();
      setActiveMenuId(null);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка смены роли');
    }
  };

  const filteredUsers = useMemo(() => {
    if (filterBy === 'Клиенты') {
      return users.filter((user) => Number(user.id_status) === 4);
    }

    if (filterBy === 'Сотрудники') {
      return users.filter((user) => [1, 2, 3].includes(Number(user.id_status)));
    }

    return users;
  }, [users, filterBy]);

  const isEmptyStats =
    adminStats &&
    adminStats.totalBookings === 0 &&
    adminStats.popularClasses.length === 0;

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Админ-панель</h1>

      <div className={styles.tabs}>
        <button
          type="button"
          className={tab === 'users' ? styles.activeTab : styles.tabButton}
          onClick={() => setTab('users')}
        >
          Пользователи
        </button>

        <button
          type="button"
          className={tab === 'stats' ? styles.activeTab : styles.tabButton}
          onClick={() => setTab('stats')}
        >
          Статистика
        </button>
      </div>

      {tab === 'users' && (
        <div className={styles.panel}>
          <div className={styles.controls}>
            <select
              className={styles.select}
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value)}
            >
              <option>Все</option>
              <option>Клиенты</option>
              <option>Сотрудники</option>
            </select>
          </div>

          {loadingUsers && <div className={styles.message}>Загрузка...</div>}
          {!loadingUsers && error && <div className={styles.message}>{error}</div>}

          {!loadingUsers && !error && (
            <div className={styles.table}>
              <div className={styles.head}>
                <div>№</div>
                <div>ФИО</div>
                <div>Логин</div>
                <div>Роль</div>
                <div></div>
              </div>

              <div className={styles.body}>
                {filteredUsers.map((user, index) => (
                  <div key={user.id_user} className={styles.row}>
                    <div className={styles.number}>№{index + 1}</div>

                    <div className={styles.fullName}>
                      {user.user_name || 'Без имени'}
                    </div>

                    <div>{user.login}</div>

                    <div>
                      {roleMap[Number(user.id_status)] || `Роль ${user.id_status}`}
                    </div>

                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.editButton}
                        onClick={() =>
                          setActiveMenuId(
                            activeMenuId === user.id_user ? null : user.id_user
                          )
                        }
                      >
                        ✎
                      </button>

                      {activeMenuId === user.id_user && (
                        <div className={styles.roleMenu}>
                          {roleOptions.map((role) => (
                            <button
                              key={role.id_status}
                              type="button"
                              className={styles.roleItem}
                              onClick={() =>
                                handleRoleChange(user.id_user, role.id_status)
                              }
                            >
                              <span>{role.label}</span>
                              <span>+</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {filteredUsers.length === 0 && (
                  <div className={styles.message}>Пользователи не найдены</div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'stats' && (
        <div className={styles.panel}>
          {loadingStats && <div className={styles.message}>Загрузка...</div>}
          {!loadingStats && error && <div className={styles.message}>{error}</div>}

          {!loadingStats && !error && isEmptyStats && (
            <div className={styles.message}>Статистика пока отсутствует</div>
          )}

          {!loadingStats && !error && adminStats && !isEmptyStats && (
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
                    {adminStats.popularClasses.map((item: any) => (
                      <div key={item.id_class} className={styles.historyRow}>
                        <div className={styles.historyInfo}>
                          <div className={styles.rowTitle}>{item.name_class}</div>
                          <div className={styles.rowMeta}>
                            {item.type_lesson} · {formatDate(item.class_date)}
                            <br />
                            Преподаватель: {item.teacher_name || 'Не указан'}
                          </div>
                        </div>

                        <div className={styles.rowActions}>
                          <button
                            type="button"
                            className={styles.openBookingsButton}
                            onClick={() => {
                              setSelectedStatsClassId(item.id_class);
                              setStatsModalOpen(true);
                            }}
                          >
                            Записи
                          </button>

                          <div className={styles.rowDate}>
                            Записей: {item.bookings_count}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}

      <ClassStatsModal
        isOpen={statsModalOpen}
        onClose={() => {
          setStatsModalOpen(false);
          setSelectedStatsClassId(null);
        }}
        classId={selectedStatsClassId}
      />
    </section>
  );
}