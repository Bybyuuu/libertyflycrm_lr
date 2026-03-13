import { Link } from 'react-router-dom';
import styles from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.left}>
        <p>ИП LIBERTY FLY</p>
        <p>Барнаул, ул Ленина 43</p>
        <p>Контактный номер: +89439237521</p>
        <p>info@gmail.com</p>
      </div>

      <div className={styles.right}>
        <Link to="/home">Главная</Link>
        <Link to="/schedule">Занятия</Link>
        <Link to="/statistics">Прайс</Link>
        <Link to="/statistics">Достижения</Link>
        <Link to="/profile">Личный кабинет</Link>
      </div>
    </footer>
  );
}