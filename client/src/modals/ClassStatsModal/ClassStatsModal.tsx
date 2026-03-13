import { useEffect, useState } from 'react';
import styles from './ClassStatsModal.module.scss';
import {
  adminService,
  type AdminClassStatsResponse,
} from '../../services/adminService';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  classId: number | null;
};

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

export default function ClassStatsModal({ isOpen, onClose, classId }: Props) {
  const [data, setData] = useState<AdminClassStatsResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function loadData() {
    if (!classId) return;

    try {
      setLoading(true);
      setError('');
      const result = await adminService.getClassStats(classId);
      setData(result);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка загрузки данных');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (isOpen && classId) {
      loadData();
    }
  }, [isOpen, classId]);

  async function toggleAttendance(id_order: number, current: number) {
    try {
      await adminService.updateAttendance(id_order, current ? 0 : 1);
      await loadData();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка обновления посещения');
    }
  }

  if (!isOpen || !classId) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>
          ×
        </button>

        {loading && <div className={styles.message}>Загрузка...</div>}
        {!loading && error && <div className={styles.message}>{error}</div>}

        {!loading && !error && data && (
          <>
            <h2 className={styles.title}>{data.class.name_class}</h2>

            <div className={styles.meta}>
              <div>Тип: {data.class.type_lesson}</div>
              <div>Дата: {formatDate(data.class.class_date)}</div>
              <div>Время: {formatTime(data.class.class_date)}</div>
              <div>Записано: {data.totalBookings}</div>
              <div>Пришло: {data.attendedCount}</div>
              <div>Всего мест: {data.class.max_dogs}</div>
            </div>

            <h3 className={styles.subtitle}>Кто записан</h3>

            {data.bookings.length === 0 ? (
              <div className={styles.message}>На занятие никто не записан</div>
            ) : (
              <div className={styles.list}>
                {data.bookings.map((item) => (
                  <div key={item.id_order} className={styles.row}>
                    <div>
                      <div className={styles.userName}>{item.user_name}</div>
                      <div className={styles.userLogin}>@{item.login}</div>
                    </div>

                    <button
                      type="button"
                      className={
                        item.is_attended ? styles.attended : styles.notAttended
                      }
                      onClick={() => toggleAttendance(item.id_order, item.is_attended)}
                    >
                      {item.is_attended ? 'Пришел' : 'Не пришел'}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}