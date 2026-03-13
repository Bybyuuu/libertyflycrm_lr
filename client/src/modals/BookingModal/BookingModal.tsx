import { useState } from 'react';
import styles from './BookingModal.module.scss';
import { bookingService } from '../../services/bookingService';
import { getCurrentUser } from '../../services/auth';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  classItem: {
    id_class: number;
    name_class: string;
    class_date: string;
    type_lesson: string;
    booked_dogs: number;
    max_dogs: number;
  } | null;
};

function formatDate(dateString: string) {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('ru-RU');
}

function formatTime(dateString: string) {
  if (!dateString || !dateString.includes('T')) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function BookingModal({ isOpen, onClose, classItem }: Props) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  if (!isOpen || !classItem) return null;

  const freePlaces = classItem.max_dogs - classItem.booked_dogs;
  const user = getCurrentUser();

  async function handleBook() {
    if (!classItem) return;

    try {
      setLoading(true);
      setSuccess('');
      setError('');

      if (!user?.id_user) {
        setError('Сначала войдите в аккаунт');
        return;
      }

      await bookingService.createBooking({
        id_user: user.id_user,
        id_dog: 1,
        id_class: classItem.id_class,
        id_payment_type: 1,
      });

      setSuccess('Вы успешно записались!');
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка записи');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>
          ×
        </button>

        <h2 className={styles.title}>Запись на занятие</h2>

        <div className={styles.info}>
          <div className={styles.row}>
            <span className={styles.label}>Занятие:</span>
            <span>{classItem.name_class}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Тип:</span>
            <span>{classItem.type_lesson}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Дата:</span>
            <span>{formatDate(classItem.class_date)}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Время:</span>
            <span>{formatTime(classItem.class_date)}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Занято мест:</span>
            <span>{classItem.booked_dogs}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Всего мест:</span>
            <span>{classItem.max_dogs}</span>
          </div>

          <div className={styles.row}>
            <span className={styles.label}>Свободно:</span>
            <span>{freePlaces}</span>
          </div>
        </div>

        {success && <p className={styles.success}>{success}</p>}
        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.actions}>
          <button className={styles.secondaryButton} onClick={onClose}>
            Закрыть
          </button>

          <button
            className={styles.primaryButton}
            onClick={handleBook}
            disabled={loading || freePlaces <= 0}
          >
            {loading ? 'Запись...' : freePlaces <= 0 ? 'Мест нет' : 'Записаться'}
          </button>
        </div>
      </div>
    </div>
  );
}