// Quản lý phiên đăng nhập mô phỏng (Mock Auth) cho 4 vai trò: Khách, SV, GV, Admin
import { api } from './api.js';

const SESSION_KEY = 'statlens:session';

export const ROLE_LABELS = {
  guest: 'Khách',
  student: 'Sinh viên',
  teacher: 'Giảng viên',
  admin: 'Quản trị viên'
};

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function getCurrentRole() {
  const session = getSession();
  return session?.role || 'guest';
}

export function saveSession(user) {
  const safeUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    studentCode: user.studentCode || '',
    className: user.className || '',
    status: user.status || 'active'
  };
  localStorage.setItem(SESSION_KEY, JSON.stringify(safeUser));
  return safeUser;
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

export async function login(email, password) {
  const users = await api.list('users');
  const found = users.find(
    (u) => u.email.toLowerCase() === String(email).trim().toLowerCase()
  );
  if (!found) {
    throw new Error('Email chưa được đăng ký trong hệ thống.');
  }
  if (found.status === 'disabled') {
    throw new Error('Tài khoản này đang bị vô hiệu hóa. Vui lòng liên hệ quản trị viên.');
  }
  if (found.password !== password) {
    throw new Error('Mật khẩu không chính xác.');
  }
  return saveSession(found);
}

export async function register({ name, email, password, className = '65CNTT1' }) {
  const users = await api.list('users');
  const exists = users.some(
    (u) => u.email.toLowerCase() === String(email).trim().toLowerCase()
  );
  if (exists) {
    throw new Error('Email này đã tồn tại. Hãy đăng nhập hoặc dùng email khác.');
  }
  const newUser = await api.create('users', {
    name: name.trim(),
    email: email.trim().toLowerCase(),
    password,
    role: 'student',
    className: className.trim() || '65CNTT1',
    studentCode: `SV${String(Date.now()).slice(-5)}`,
    status: 'active',
    createdAt: new Date().toISOString()
  });
  return saveSession(newUser);
}

export function homePageForRole(role) {
  switch (role) {
    case 'student': return 'student/dashboard.html';
    case 'teacher': return 'teacher/dashboard.html';
    case 'admin': return 'admin/dashboard.html';
    default: return 'index.html';
  }
}
