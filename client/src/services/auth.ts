const USER_KEY = 'user';

export function setCurrentUser(user: any) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function getCurrentUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated() {
  return !!getCurrentUser();
}

export function clearAuth() {
  localStorage.removeItem(USER_KEY);
}

export function logout() {
  localStorage.removeItem(USER_KEY);
}