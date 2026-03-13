import { Navigate } from 'react-router-dom';
import { getRole, isAuthenticated } from '../services/auth';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  // Проверяем авторизацию
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const role = getRole();

  // Если роли не совпадают, отправляем в свой кабинет
  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    if (role === 'client') return <Navigate to="/client" replace />;
    if (role === 'manager') return <Navigate to="/manager" replace />;
    if (role === 'admin') return <Navigate to="/admin" replace />;
    return <Navigate to="/login" replace />;
  }

  return children;
}
