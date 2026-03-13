import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createClass, deleteClass, getClasses, updateClass } from '../services/api';
import { logout } from '../services/auth';

const emptyForm = {
  name_class: '',
  id_teacher: '',
  type_lesson: '',
  class_date: '',
  is_open: '1',
  max_dogs: '',
};

export default function ManagerDashboard() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  async function loadClasses() {
    try {
      const data = await getClasses();
      setClasses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadClasses();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    try {
      if (editingId) {
        await updateClass(editingId, {
          ...form,
          is_open: Number(form.is_open),
          max_dogs: Number(form.max_dogs),
        });
      } else {
        await createClass({
          ...form,
          is_open: Number(form.is_open),
          max_dogs: Number(form.max_dogs),
        });
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadClasses();
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(item) {
    setEditingId(item.id_class);
    setForm({
      name_class: item.name_class || '',
      id_teacher: item.id_teacher || '',
      type_lesson: item.type_lesson || '',
      class_date: item.class_date || '',
      is_open: String(item.is_open ?? '1'),
      max_dogs: String(item.max_dogs ?? ''),
    });
  }

  async function handleDelete(id) {
    setError('');
    try {
      await deleteClass(id);
      await loadClasses();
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
      <h1>Панель менеджера</h1>

      <h2>{editingId ? 'Редактировать занятие' : 'Создать занятие'}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            name="name_class"
            placeholder="Название"
            value={form.name_class}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            name="id_teacher"
            placeholder="ID преподавателя"
            value={form.id_teacher}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            name="type_lesson"
            placeholder="Тип занятия"
            value={form.type_lesson}
            onChange={handleChange}
          />
        </div>
        <div>
          <input
            name="class_date"
            placeholder="Дата занятия (YYYY-MM-DD)"
            value={form.class_date}
            onChange={handleChange}
          />
        </div>
        <div>
          <select name="is_open" value={form.is_open} onChange={handleChange}>
            <option value="1">Открыто</option>
            <option value="0">Закрыто</option>
          </select>
        </div>
        <div>
          <input
            name="max_dogs"
            placeholder="Макс. собак"
            value={form.max_dogs}
            onChange={handleChange}
          />
        </div>
        <button type="submit">Сохранить</button>
        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId(null);
              setForm(emptyForm);
            }}
          >
            Отмена
          </button>
        )}
      </form>

      {error && <div>{error}</div>}

      <h2>Список занятий</h2>
      <ul>
        {classes.map((item) => (
          <li key={item.id_class}>
            {item.name_class} | {item.type_lesson} | {item.class_date} |{' '}
            {item.is_open ? 'Открыто' : 'Закрыто'} | Макс: {item.max_dogs}
            <button onClick={() => startEdit(item)}>Редактировать</button>
            <button onClick={() => handleDelete(item.id_class)}>Удалить</button>
          </li>
        ))}
      </ul>

      <button onClick={handleLogout}>Выйти</button>
    </div>
  );
}
