import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div>
      <h1>404</h1>
      <div>Страница не найдена</div>
      <Link to="/login">На главную</Link>
    </div>
  );
}
