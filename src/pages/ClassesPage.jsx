import { useEffect, useState } from 'react';
import { getClasses } from '../services/api';

export default function ClassesPage() {
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        const data = await getClasses();
        setClasses(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      }
    }
    load();
  }, []);

  return (
    <div>
      <h1>Занятия</h1>
      {error && <div>{error}</div>}
      <ul>
        {classes.map((item) => (
          <li key={item.id_class}>
            {item.name_class} | {item.type_lesson} | {item.class_date} |{' '}
            {item.is_open ? 'Открыто' : 'Закрыто'} | Макс: {item.max_dogs}
          </li>
        ))}
      </ul>
    </div>
  );
}
