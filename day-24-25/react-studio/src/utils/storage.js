import { initialUsers } from '../data/users.js';

export function readStorage(key, fallback) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return fallback;
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch (error) {
    console.warn(`[React Studio] Could not read ${key} from localStorage.`, error);
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.warn(`[React Studio] Could not save ${key} to localStorage.`, error);
    return false;
  }
}

export function normalizeUsers(value) {
  if (!Array.isArray(value)) return initialUsers;
  const roles = new Set(['Admin', 'Developer', 'Designer', 'Viewer']);
  const statuses = new Set(['Active', 'Away', 'Inactive']);
  const colors = new Set(['lavender', 'peach', 'mint', 'blue', 'rose', 'gold']);
  const seen = new Set();
  return value.filter(user => user && typeof user === 'object').map((user, index) => {
    const name = typeof user.name === 'string' && user.name.trim() ? user.name.trim() : 'Unnamed user';
    let id = user.id ?? `restored-${index}`;
    if (seen.has(String(id))) id = `restored-${index}-${String(id)}`;
    seen.add(String(id));
    const initials = typeof user.initials === 'string' && user.initials.trim()
      ? user.initials.trim()
      : name.split(/\s+/).map(part => part[0]).join('').slice(0, 2).toUpperCase();
    return { id, name, email: typeof user.email === 'string' ? user.email : '', role: roles.has(user.role) ? user.role : 'Viewer', status: statuses.has(user.status) ? user.status : 'Active', initials, color: colors.has(user.color) ? user.color : 'lavender' };
  });
}
