import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { classesService, type ClassItem } from '../../services/classesService';

export default function ClassDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<ClassItem | null>(null);

  useEffect(() => {
    async function loadClass() {
      const classes = await classesService.getClasses();
      const found = classes.find((cls) => String(cls.id_class) === String(id));
      setItem(found || null);
    }

    loadClass();
  }, [id]);

  if (!item) {
    return (
      <div style={{ padding: '24px 0' }}>
        <h1>Занятие не найдено</h1>
        <button onClick={() => navigate('/home')}>К расписанию</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
        <div>
          <h1 style={{ marginBottom: 8 }}>{item.name_class}</h1>
          <p>{item.type_lesson}</p>
        </div>

        <button onClick={() => navigate('/schedule')}>К расписанию</button>
      </div>

      <div
        style={{
          background: 'rgba(248, 245, 238, 0.82)',
          padding: 24,
          borderRadius: 24,
          marginBottom: 18,
        }}
      >
        <p><strong>Дата и время:</strong> {item.class_date}</p>
        <p><strong>Места:</strong> Записано {item.booked_dogs}</p>
        <p><strong>Формат:</strong> {item.type_lesson}</p>
      </div>

      <div
        style={{
          background: 'rgba(248, 245, 238, 0.82)',
          padding: 24,
          borderRadius: 24,
          marginBottom: 18,
        }}
      >
        <h2>Что будет на занятии</h2>
        <ul>
          <li>Разбор запроса</li>
          <li>Практические упражнения</li>
          <li>Рекомендации для дома</li>
        </ul>
      </div>

      <div
        style={{
          background: 'rgba(248, 245, 238, 0.82)',
          padding: 24,
          borderRadius: 24,
        }}
      >
        <h2>Кому подходит</h2>
        <p>Подходит для владельцев собак, которым нужна системная работа и практика.</p>
      </div>
    </div>
  );
}