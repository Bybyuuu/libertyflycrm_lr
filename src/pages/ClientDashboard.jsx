import { Link, useNavigate } from 'react-router-dom';
import { getUser, logout } from '../services/auth';

export default function ClientDashboard() {
  const navigate = useNavigate();
  const user = getUser();

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <h1>Кабинет клиента</h1>
      <div>Здравствуйте, {user?.user_name || 'клиент'}!</div>
      <div>
        <Link to="/dogs">Мои собаки</Link>
      </div>
      <div>
        <Link to="/classes">Занятия</Link>
      </div>
      <div>
        <Link to="/orders">Записи на занятия</Link>
      </div>
      <button onClick={handleLogout}>Выйти</button>
    </div>
  );
}
