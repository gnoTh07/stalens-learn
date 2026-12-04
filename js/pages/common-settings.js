// Trang cài đặt: lưu theme, chế độ bài giảng mặc định, tốc độ animation và khôi phục dữ liệu mẫu
import { api } from '../api.js';
import { applyTheme, getTheme } from '../main.js';
import { confirmDialog, toast } from '../ui.js';

const LESSON_MODE_KEY = 'statlens:lessonMode';
const GAME_ANIM_KEY = 'statlens:gameAnim';

const form = document.getElementById('settings-form');
const modeBadge = document.getElementById('api-mode-badge');

form.theme.value = getTheme();
form.lessonMode.value = localStorage.getItem(LESSON_MODE_KEY) || 'formal';
form.gameAnim.value = localStorage.getItem(GAME_ANIM_KEY) || 'normal';

form.addEventListener('submit', (e) => {
  e.preventDefault();
  applyTheme(form.theme.value);
  localStorage.setItem(LESSON_MODE_KEY, form.lessonMode.value);
  localStorage.setItem(GAME_ANIM_KEY, form.gameAnim.value);
  toast('Đã lưu cài đặt cá nhân!', 'success');
});

api.getMode().then((m) => {
  modeBadge.textContent = m === 'server' ? 'JSON Server (localhost:3000)' : 'LocalStorage (seed từ db.json)';
});

document.getElementById('btn-reset-db').addEventListener('click', async () => {
  const ok = await confirmDialog({
    title: 'Khôi phục dữ liệu mẫu?',
    message: 'Toàn bộ thay đổi lưu trong LocalStorage sẽ bị xóa và tải lại từ db.json.',
    confirmText: 'Khôi phục ngay',
    danger: true
  });
  if (!ok) return;
  await api.resetLocalDb();
  toast('Đã khôi phục dữ liệu mẫu thành công!', 'success');
});
