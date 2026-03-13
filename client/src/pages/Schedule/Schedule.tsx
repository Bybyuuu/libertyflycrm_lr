import { useEffect, useMemo, useState } from 'react';
import styles from './Schedule.module.scss';
import { classesService, type ClassItem } from '../../services/classesService';
import BookingModal from '../../modals/BookingModal/BookingModal';
import ScheduleEditModal from '../../modals/ScheduleEditModal/ScheduleEditModal';
import { getCurrentUser } from '../../services/auth';

const DAYS = ['ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ', 'ВС'];
const TIMES = ['12:00', '15:00', '17:00'];

type ScheduleCard = {
  id: number;
  title: string;
  day: string;
  time: string;
  note: string;
  type: string;
  raw: ClassItem;
};

function getLessonLabel(type: string) {
  const value = type.toLowerCase();

  if (value.includes('инд')) return 'Щенки';
  if (value.includes('груп')) return 'Воспитание';
  return 'Занятие';
}

function getLessonClass(type: string) {
  const value = type.toLowerCase();

  if (value.includes('инд')) return styles.blue;
  return styles.green;
}

function mapClassToGrid(item: ClassItem): ScheduleCard {
  const date = new Date(item.class_date);
  const jsDay = date.getDay();

  const dayMap = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
  const day = dayMap[jsDay] || 'ПН';

  const lessonTitle = getLessonLabel(item.type_lesson);
  const time = TIMES[(item.id_class - 1) % TIMES.length];

  const note =
    lessonTitle === 'Щенки'
      ? 'Открытое занятие'
      : `${item.booked_dogs}/${item.max_dogs}`;

  return {
    id: item.id_class,
    title: lessonTitle,
    day,
    time,
    note,
    type: item.type_lesson,
    raw: item,
  };
}

export default function SchedulePage() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedClass, setSelectedClass] = useState<ClassItem | null>(null);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);

  const currentUser = getCurrentUser();
  const isAdmin = Number(currentUser?.id_status) === 1;

  async function loadClasses() {
    try {
      setLoading(true);
      setError('');

      const data = await classesService.getClasses();
      setClasses(data);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || 'Ошибка загрузки занятий');
      setClasses([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadClasses();
  }, []);

  const gridItems = useMemo(() => classes.map(mapClassToGrid), [classes]);

  const getCellItems = (day: string, time: string) =>
    gridItems.filter((item) => item.day === day && item.time === time);

  const handleClassClick = (item: ClassItem) => {
    setSelectedClass(item);

    if (isAdmin) {
      setEditModalOpen(true);
    } else {
      setBookingModalOpen(true);
    }
  };

  const closeBookingModal = () => {
    setBookingModalOpen(false);
    setSelectedClass(null);
  };

  const closeEditModal = () => {
    setEditModalOpen(false);
    setSelectedClass(null);
  };

  return (
    <section className={styles.page}>
      <div className={styles.wrapper}>
        <div className={styles.topBar}>
          <h1 className={styles.title}>Расписание занятий</h1>

          {isAdmin && (
            <button
              className={styles.addButton}
              onClick={() => {
                setSelectedClass(null);
                setEditModalOpen(true);
              }}
            >
              Добавить занятие
            </button>
          )}
        </div>

        {loading && <div className={styles.message}>Загрузка...</div>}
        {!loading && error && <div className={styles.message}>{error}</div>}

        {!loading && !error && classes.length === 0 && (
          <div className={styles.message}>Занятий пока нет</div>
        )}

        {!loading && !error && classes.length > 0 && (
          <div className={styles.scheduleCard}>
            <div className={styles.headerRow}>
              <div className={`${styles.headerCell} ${styles.timeHeader}`}>
                Время
              </div>

              {DAYS.map((day) => (
                <div key={day} className={styles.headerCell}>
                  {day}
                </div>
              ))}
            </div>

            {TIMES.map((time) => (
              <div key={time} className={styles.bodyRow}>
                <div className={styles.timeCell}>{time}</div>

                {DAYS.map((day) => {
                  const items = getCellItems(day, time);

                  return (
                    <div key={`${day}-${time}`} className={styles.gridCell}>
                      {items.map((item) => (
                        <button
                          key={item.id}
                          className={styles.lessonButton}
                          onClick={() => handleClassClick(item.raw)}
                        >
                          <div className={styles.lessonWrap}>
                            <div
                              className={`${styles.lessonBadge} ${getLessonClass(item.type)}`}
                            >
                              {item.title}
                            </div>
                            <div className={styles.lessonNote}>{item.note}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={closeBookingModal}
        classItem={selectedClass}
      />

      <ScheduleEditModal
        isOpen={editModalOpen}
        onClose={closeEditModal}
        classItem={selectedClass}
        onSaved={loadClasses}
      />
    </section>
  );
}