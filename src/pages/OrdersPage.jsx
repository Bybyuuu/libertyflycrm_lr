import { useEffect, useState } from 'react';
import { createOrder, cancelOrder, getClasses, getDogs, getPaymentTypes } from '../services/api';

export default function OrdersPage() {
  const [dogs, setDogs] = useState([]);
  const [classes, setClasses] = useState([]);
  const [paymentTypes, setPaymentTypes] = useState([]);
  const [form, setForm] = useState({ id_dog: '', id_class: '', id_payment_type: '' });
  const [cancelId, setCancelId] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    async function loadAll() {
      try {
        const [dogsData, classesData, payData] = await Promise.all([
          getDogs(),
          getClasses(),
          getPaymentTypes(),
        ]);
        setDogs(Array.isArray(dogsData) ? dogsData : []);
        setClasses(Array.isArray(classesData) ? classesData : []);
        setPaymentTypes(Array.isArray(payData) ? payData : []);
      } catch (err) {
        setError(err.message);
      }
    }
    loadAll();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleCreateOrder(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await createOrder({
        id_dog: Number(form.id_dog),
        id_class: Number(form.id_class),
        id_payment_type: Number(form.id_payment_type),
      });
      setSuccess('Запись создана');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleCancel(e) {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await cancelOrder(cancelId);
      setSuccess('Запись отменена');
      setCancelId('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Записи на занятия</h1>

      <h2>Создать запись</h2>
      <form onSubmit={handleCreateOrder}>
        <div>
          <select name="id_dog" value={form.id_dog} onChange={handleChange}>
            <option value="">Выберите собаку</option>
            {dogs.map((d) => (
              <option key={d.id_dog} value={d.id_dog}>
                {d.dog_name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <select name="id_class" value={form.id_class} onChange={handleChange}>
            <option value="">Выберите занятие</option>
            {classes.map((c) => (
              <option key={c.id_class} value={c.id_class}>
                {c.name_class} ({c.class_date})
              </option>
            ))}
          </select>
        </div>
        <div>
          <select
            name="id_payment_type"
            value={form.id_payment_type}
            onChange={handleChange}
          >
            <option value="">Способ оплаты</option>
            {paymentTypes.map((p) => (
              <option key={p.id_payment_type} value={p.id_payment_type}>
                {p.payment_name}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Записать</button>
      </form>

      <h2>Отменить запись</h2>
      <form onSubmit={handleCancel}>
        <div>
          <input
            placeholder="ID заказа"
            value={cancelId}
            onChange={(e) => setCancelId(e.target.value)}
          />
        </div>
        <button type="submit">Отменить</button>
      </form>

      {error && <div>{error}</div>}
      {success && <div>{success}</div>}
    </div>
  );
}
