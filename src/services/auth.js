const USER_KEY = 'lf_user';
const TOKEN_KEY = 'lf_token';
const ROLE_KEY = 'lf_role';

export function setUserAuth({ user, token, role }) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
}

export function getUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function getRole() {
  return localStorage.getItem(ROLE_KEY) || 'guest';
}

export function logout() {
  localStorage.removeItem(USER_KEY);
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
}

export function isAuthenticated() {
  return Boolean(getToken());
}
