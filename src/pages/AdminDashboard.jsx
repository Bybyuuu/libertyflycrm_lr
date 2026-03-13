import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUsers, setUserRole } from '../services/api';
import { logout } from '../services/auth';


const ROLE_OPTIONS = [
  { id: 1, label: 'client' },
  { id: 2, label: 'manager' },
  { id: 3, label: 'admin' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [rolesByUser, setRolesByUser] = useState({});
  const [error, setError] = useState('');

  async function loadUsers() {
    try {
      const data = await getUsers();
      const list = Array.isArray(data) ? data : [];
      setUsers(list);

      const map = {};
      list.forEach((u) => {
        map[u.id_user] = u.id_status ?? ROLE_OPTIONS[0].id;
      });
      setRolesByUser(map);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function handleChange(userId, value) {
    setRolesByUser({ ...rolesByUser, [userId]: Number(value) });
  }

  async function handleSave(userId) {
    setError('');
    try {
      await setUserRole(userId, { id_status: rolesByUser[userId] });
      await loadUsers();
    } catch (err) {
      setError(err.message);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div>
      <h1>Панель администратора</h1>
      {error && <div>{error}</div>}
      <ul>
        {users.map((u) => (
          <li key={u.id_user}>
            {u.user_name || u.login} (ID: {u.id_user})
            <select
              value={rolesByUser[u.id_user]}
              onChange={(e) => handleChange(u.id_user, e.target.value)}
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
            <button onClick={() => handleSave(u.id_user)}>Сохранить роль</button>
          </li>
        ))}
      </ul>

      <button onClick={handleLogout}>Выйти</button>
    </div>
  );
}
