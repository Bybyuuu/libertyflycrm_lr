import { useEffect, useState } from 'react';
import { addDog, deleteDog, getDogs, updateDog } from '../services/api';

export default function DogsPage() {
  const [dogs, setDogs] = useState([]);
  const [newDog, setNewDog] = useState({ dog_name: '', dog_age: '' });
  const [renameById, setRenameById] = useState({});
  const [error, setError] = useState('');

  async function loadDogs() {
    try {
      const data = await getDogs();
      const list = Array.isArray(data) ? data : [];
      setDogs(list);

      const map = {};
      list.forEach((d) => {
        map[d.id_dog] = d.dog_name || '';
      });
      setRenameById(map);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadDogs();
  }, []);

  function handleNewChange(e) {
    setNewDog({ ...newDog, [e.target.name]: e.target.value });
  }

  async function handleAddDog(e) {
    e.preventDefault();
    setError('');
    try {
      await addDog(newDog);
      setNewDog({ dog_name: '', dog_age: '' });
      await loadDogs();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRename(id) {
    setError('');
    try {
      await updateDog(id, { dog_name: renameById[id] });
      await loadDogs();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      await deleteDog(id);
      await loadDogs();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Мои собаки</h1>

      <h2>Добавить собаку</h2>
      <form onSubmit={handleAddDog}>
        <div>
          <input
            name="dog_name"
            placeholder="Кличка"
            value={newDog.dog_name}
            onChange={handleNewChange}
          />
        </div>
        <div>
          <input
            name="dog_age"
            placeholder="Возраст"
            value={newDog.dog_age}
            onChange={handleNewChange}
          />
        </div>
        <button type="submit">Добавить</button>
      </form>

      {error && <div>{error}</div>}

      <h2>Список</h2>
      <ul>
        {dogs.map((dog) => (
          <li key={dog.id_dog}>
            {dog.dog_name} (возраст: {dog.dog_age})
            <div>
              <input
                value={renameById[dog.id_dog] || ''}
                onChange={(e) =>
                  setRenameById({ ...renameById, [dog.id_dog]: e.target.value })
                }
              />
              <button onClick={() => handleRename(dog.id_dog)}>Переименовать</button>
            </div>
            <button onClick={() => handleDelete(dog.id_dog)}>Удалить</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
