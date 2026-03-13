import { useEffect, useState } from 'react';
import styles from './ScheduleEditModal.module.scss';
import { classesService, type ClassItem } from '../../services/classesService';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  classItem: ClassItem | null;
  onSaved: () => Promise<void> | void;
};

type TeacherItem = {
  id_user: number;
  user_name: string;
  login: string;
  id_status: number;
};

function splitDateTime(value: string) {
  if (!value) return { date: '', time: '' };

  if (value.includes('T')) {
    const [date, timePart] = value.split('T');
    return { date, time: (timePart || '').slice(0, 5) };
  }

  return { date: value, time: '' };
}

export default function ScheduleEditModal({
  isOpen,
  onClose,
  classItem,
  onSaved,
}: Props) {
  const isCreateMode = !classItem;

  const [nameClass, setNameClass] = useState('');
  const [typeLesson, setTypeLesson] = useState('');
  const [classDate, setClassDate] = useState('');
  const [classTime, setClassTime] = useState('');
  const [maxDogs, setMaxDogs] = useState(0);
  const [bookedDogs, setBookedDogs] = useState(0);
  const [idTeacher, setIdTeacher] = useState<number>(0);
  const [teachers, setTeachers] = useState<TeacherItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [teachersLoading, setTeachersLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const loadTeachers = async () => {
    try {
      setTeachersLoading(true);

      const response = await fetch('/api/admin/users');
      const data = await response.json();

      const items = Array.isArray(data?.data?.items) ? data.data.items : [];
      const teachersOnly = items
        .map((item: any) => ({
          id_user: Number(item.id_user),
          user_name: item.user_name,
          login: item.login,
          id_status: Number(item.id_status),
        }))
        .filter((user: TeacherItem) => user.id_status === 3);

      setTeachers(teachersOnly);

      if (!classItem && teachersOnly.length > 0) {
        setIdTeacher(teachersOnly[0].id_user);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTeachersLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadTeachers();
    }
  }, [isOpen]);

  useEffect(() => {
    if (classItem) {
      const parsed = splitDateTime(classItem.class_date);

      setNameClass(classItem.name_class);
      setTypeLesson(classItem.type_lesson);
      setClassDate(parsed.date);
      setClassTime(parsed.time);
      setMaxDogs(classItem.max_dogs);
      setBookedDogs(classItem.booked_dogs);
      setIdTeacher(Number(classItem.id_teacher));
    } else {
      setNameClass('');
      setTypeLesson('');
      setClassDate('');
      setClassTime('');
      setMaxDogs(0);
      setBookedDogs(0);
      setIdTeacher(0);
    }

    setError('');
    setSuccess('');
  }, [classItem, isOpen]);

  if (!isOpen) return null;

  const fullDateTime = classTime ? `${classDate}T${classTime}:00` : classDate;

  const handleSave = async () => {
    try {
      setLoading(true);
      setError('');
      setSuccess('');

      if (!nameClass.trim()) {
        setError('Введите название занятия');
        return;
      }

      if (!typeLesson.trim()) {
        setError('Введите тип занятия');
        return;
      }

      if (!classDate) {
        setError('Выберите дату занятия');
        return;
      }

      if (!idTeacher) {
        setError('Выберите преподавателя');
        return;
      }

      if (isCreateMode) {
        await classesService.createClass({
          name_class: nameClass.trim(),
          type_lesson: typeLesson.trim(),
          class_date: fullDateTime,
          max_dogs: Number(maxDogs),
          booked_dogs: Number(bookedDogs),
          id_teacher: Number(idTeacher),
          is_open: 1,
        });

        setSuccess('Занятие создано');
      } else {
        await classesService.updateClass(classItem.id_class, {
          name_class: nameClass.trim(),
          type_lesson: typeLesson.trim(),
          class_date: fullDateTime,
          max_dogs: Number(maxDogs),
          booked_dogs: Number(bookedDogs),
          id_teacher: Number(idTeacher),
        });

        setSuccess('Изменения сохранены');
      }

      await onSaved();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка сохранения');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!classItem) return;

    const confirmed = window.confirm('Удалить занятие?');
    if (!confirmed) return;

    try {
      setLoading(true);
      setError('');
      setSuccess('');

      await classesService.deleteClass(classItem.id_class);
      await onSaved();
      onClose();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка удаления');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>
          ×
        </button>

        <h2 className={styles.title}>
          {isCreateMode ? 'Добавление занятия' : 'Редактирование занятия'}
        </h2>

        <div className={styles.form}>
          <div className={styles.row}>
            <label>Название</label>
            <input
              value={nameClass}
              onChange={(e) => setNameClass(e.target.value)}
            />
          </div>

          <div className={styles.row}>
            <label>Тип занятия</label>
            <input
              value={typeLesson}
              onChange={(e) => setTypeLesson(e.target.value)}
            />
          </div>

          <div className={styles.row}>
            <label>Дата</label>
            <input
              type="date"
              value={classDate}
              onChange={(e) => setClassDate(e.target.value)}
            />
          </div>

          <div className={styles.row}>
            <label>Время</label>
            <input
              type="time"
              value={classTime}
              onChange={(e) => setClassTime(e.target.value)}
            />
          </div>

          <div className={styles.row}>
            <label>Всего мест</label>
            <input
              type="number"
              value={maxDogs}
              onChange={(e) => setMaxDogs(Number(e.target.value))}
            />
          </div>

          <div className={styles.row}>
            <label>Занято мест</label>
            <input
              type="number"
              value={bookedDogs}
              onChange={(e) => setBookedDogs(Number(e.target.value))}
            />
          </div>

          <div className={styles.row}>
            <label>Преподаватель</label>
            <select
              value={idTeacher || ''}
              onChange={(e) => setIdTeacher(Number(e.target.value))}
              disabled={teachersLoading}
            >
              <option value="">
                {teachersLoading ? 'Загрузка преподавателей...' : 'Выберите преподавателя'}
              </option>

              {teachers.map((teacher) => (
                <option key={teacher.id_user} value={teacher.id_user}>
                  {teacher.user_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {success && <p className={styles.success}>{success}</p>}
        {error && <p className={styles.error}>{error}</p>}

        <div className={styles.actions}>
          <button
            className={styles.saveButton}
            onClick={handleSave}
            disabled={loading}
          >
            {loading ? 'Сохранение...' : isCreateMode ? 'Создать' : 'Сохранить'}
          </button>

          {!isCreateMode && (
            <button
              className={styles.deleteButton}
              onClick={handleDelete}
              disabled={loading}
            >
              Удалить
            </button>
          )}
        </div>
      </div>
    </div>
  );
}