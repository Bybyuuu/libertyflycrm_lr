import { NavLink } from 'react-router-dom';
import styles from './Header.module.scss';

const navItems = [
  { label: 'Главная', to: '/home' },
  { label: 'Расписание', to: '/schedule' },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.icon}>🐾</div>
        <div>
          <div className={styles.title}>LIBERTY FLY</div>
          <div className={styles.subtitle}>Школа воспитания собак</div>
        </div>
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <NavLink to="/profile" className={styles.profileButton}>
        Личный кабинет
      </NavLink>
    </header>
  );
}