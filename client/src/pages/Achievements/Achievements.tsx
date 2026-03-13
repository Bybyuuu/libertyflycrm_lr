import Card from '../../components/UI/Card/Card';
import styles from './Achievements.module.scss';

export default function Achievements() {
  return (
    <div className={styles.page}>
      <Card className={styles.hero}>
        <div>
          <h2>Победы наших учеников на соревнованиях</h2>
          <p>
            Мы поддерживаем каждого ученика и помогаем достичь результатов. Здесь —
            важные победы и вдохновляющие истории.
          </p>
        </div>
        <div className={styles.heroImage} />
      </Card>

      <div className={styles.grid}>
        <Card className={styles.card}>
          <div className={styles.image} />
          <h3>Кубок Алтая 2025</h3>
          <p>1 место в номинации «Лучший трюк» и 2 место в аджилити.</p>
        </Card>
        <Card className={styles.card}>
          <div className={styles.image} />
          <h3>Городской фестиваль</h3>
          <p>Наши питомцы получили призы в дисциплине «Послушание».</p>
        </Card>
      </div>

      <div className={styles.twoColumn}>
        <Card className={styles.large}>
          <h3>Победы наших учеников</h3>
          <div className={styles.gallery}>
            <div className={styles.photo} />
            <div className={styles.photo} />
          </div>
        </Card>
        <Card className={styles.large}>
          <h3>Сертифицированные преподаватели</h3>
          <div className={styles.gallery}>
            <div className={styles.photo} />
            <div className={styles.photo} />
          </div>
        </Card>
      </div>
    </div>
  );
}
