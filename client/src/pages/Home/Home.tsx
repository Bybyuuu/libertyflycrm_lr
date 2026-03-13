import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Home.module.scss';
import { classesService, type ClassItem } from '../../services/classesService';

export default function Home() {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadClasses() {
      try {
        const data = await classesService.getClasses();
        setClasses(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadClasses();
  }, []);

  return (
    <section className={styles.page}>
      <div className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Школа дрессировки собак LIBERTY FLY</h1>
          <p className={styles.heroText}>
            Современные методики воспитания и тёплая атмосфера для вашего питомца.
            Помогаем раскрыть лучшие качества собаки и укрепить доверие.
          </p>

          <button
            className={styles.primaryButton}
            onClick={() => navigate('/schedule')}
          >
            Записаться на занятие
          </button>
        </div>

        <div className={styles.heroImage} />
      </div>

      <div className={styles.sectionHead}>
        <h2 className={styles.sectionTitle}>Занятия</h2>
      </div>

      {loading ? (
        <div className={styles.message}>Загрузка...</div>
      ) : (
        <div className={styles.cards}>
          {classes.map((item) => (
            <article key={item.id_class} className={styles.card}>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{item.name_class}</h3>

                <p className={styles.cardMeta}>
                  {item.is_open ? 'Открытое занятие' : 'Закрытое занятие'}
                </p>

                <p className={styles.cardMeta}>{item.class_date}</p>
                <p className={styles.cardMeta}>Записано: {item.booked_dogs}</p>

                <div className={styles.actions}>
                  <button
                    className={styles.primaryButtonSmall}
                    onClick={() => navigate('/schedule')}
                  >
                    Записаться
                  </button>

                  <button
                    className={styles.secondaryButton}
                    onClick={() => navigate(`/classes/${item.id_class}`)}
                  >
                    Подробнее
                  </button>
                </div>
              </div>

              <div className={styles.cardImage} />
            </article>
          ))}
        </div>
      )}
    </section>
  );
}