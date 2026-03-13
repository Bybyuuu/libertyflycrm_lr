import { API_BASE_URL, API_ENDPOINTS } from './config';
import { getToken } from './auth';

async function request(url, options = {}) {
  const token = getToken();

  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  const isJson = res.headers.get('content-type')?.includes('application/json');
  const data = isJson ? await res.json() : null;

  if (!res.ok) {
    const message = data?.message || 'Ошибка запроса к серверу';
    throw new Error(message);
  }

  return data;
}

export function login({ login, password }) {
  return request(API_ENDPOINTS.auth.login, {
    method: 'POST',
    body: JSON.stringify({ login, password }),
  });
}

export function register({ user_name, login, password }) {
  return request(API_ENDPOINTS.auth.register, {
    method: 'POST',
    body: JSON.stringify({ user_name, login, password }),
  });
}

export function getDogs() {
  return request(API_ENDPOINTS.dogs.list);
}

export function addDog({ dog_name, dog_age }) {
  return request(API_ENDPOINTS.dogs.create, {
    method: 'POST',
    body: JSON.stringify({ dog_name, dog_age }),
  });
}

export function updateDog(id, { dog_name }) {
  return request(API_ENDPOINTS.dogs.update(id), {
    method: 'PUT',
    body: JSON.stringify({ dog_name }),
  });
}

export function deleteDog(id) {
  return request(API_ENDPOINTS.dogs.remove(id), {
    method: 'DELETE',
  });
}

export function getClasses() {
  return request(API_ENDPOINTS.classes.list);
}

export function createClass(payload) {
  return request(API_ENDPOINTS.classes.create, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function updateClass(id, payload) {
  return request(API_ENDPOINTS.classes.update(id), {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export function deleteClass(id) {
  return request(API_ENDPOINTS.classes.remove(id), {
    method: 'DELETE',
  });
}

export function createOrder({ id_dog, id_class, id_payment_type }) {
  return request(API_ENDPOINTS.orders.create, {
    method: 'POST',
    body: JSON.stringify({ id_dog, id_class, id_payment_type }),
  });
}

export function cancelOrder(id) {
  return request(API_ENDPOINTS.orders.cancel(id), {
    method: 'DELETE',
  });
}

export function getUsers() {
  return request(API_ENDPOINTS.admin.users);
}

export function setUserRole(id, { id_status }) {
  return request(API_ENDPOINTS.admin.setUserRole(id), {
    method: 'POST',
    body: JSON.stringify({ id_status }),
  });
}

export function getPaymentTypes() {
  return request(API_ENDPOINTS.payment.types);
}

export function getPaymentStatuses() {
  return request(API_ENDPOINTS.payment.statuses);
}
