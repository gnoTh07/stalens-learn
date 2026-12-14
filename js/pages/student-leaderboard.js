// Bảng xếp hạng đã được tích hợp trực tiếp vào Mini Game — tự chuyển hướng để giữ tương thích liên kết cũ
window.location.replace('game.html?tab=leaderboard');
import { api } from '../api.js';
import { getSession } from '../auth.js';
import { renderLoading, renderEmpty, renderError, escapeHtml } from '../ui.js';

const root = document.getElementById('leaderboard-root');
const sortSelect = document.getElementById('lb-sort');
const classSelect = document.getElementById('lb-class');
const session = getSession();

let runs = [];
let usersMap = new Map();

function renderTable() {
  const sortBy = sortSelect.value;
  const clsFilter = classSelect.value;

  const statsByUser = new Map();
  for (const r of runs) {
    const u = usersMap.get(r.userId);
    const className = r.className || u?.className || '65CNTT1';
    if (clsFilter !== 'all' && className !== clsFilter) continue;

    if (!statsByUser.has(r.userId)) {
      statsByUser.set(r.userId, {
        userId: r.userId,
        name: r.userName || u?.name || `SV #${r.userId}`,
        className,
        runsCount: 0,
        bestScore: 0,
        totalScore: 0,
        maxStreak: 0,
        totalCorrect: 0,
        totalQuestions: 0
      });
    }
    const st = statsByUser.get(r.userId);
    st.runsCount += 1;
    st.bestScore = Math.max(st.bestScore, Number(r.score) || 0);
    st.totalScore += Number(r.score) || 0;
    st.maxStreak = Math.max(st.maxStreak, Number(r.maxStreak) || 0);
    st.totalCorrect += Number(r.correctCount) || 0;
    st.totalQuestions += Number(r.totalQuestions) || 0;
  }

  const rows = Array.from(statsByUser.values()).sort((a, b) => b[sortBy] - a[sortBy]);
  if (rows.length === 0) {
    renderEmpty(root, {
      title: 'Chưa có lượt chơi nào',
      message: 'Hãy trở thành người đầu tiên ghi danh trên bảng xếp hạng!',
      actionText: 'Chơi Mini Game ngay',
      actionHref: 'game.html'
    });
    return;
  }

  const medals = ['🥇', '🥈', '🥉'];
  root.innerHTML = `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>
            <th>Hạng</th>
            <th>Sinh viên</th>
            <th>Lớp</th>
            <th>Số lượt</th>
            <th>Điểm cao nhất</th>
            <th>Tổng điểm</th>
            <th>Chuỗi dài nhất</th>
            <th>Độ chính xác</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((r, i) => {
            const acc = r.totalQuestions ? Math.round((r.totalCorrect / r.totalQuestions) * 100) : 0;
            const isMe = session && Number(r.userId) === Number(session.id);
            return `
              <tr>
                <td class="mono"><strong>${medals[i] || `#${i + 1}`}</strong></td>
                <td><strong>${escapeHtml(r.name)}</strong> ${isMe ? '<span class="badge badge-primary">Bạn</span>' : ''}</td>
                <td>${escapeHtml(r.className)}</td>
                <td class="mono">${r.runsCount}</td>
                <td class="mono"><strong>${r.bestScore}</strong></td>
                <td class="mono">${r.totalScore}</td>
                <td class="mono">🔥 ${r.maxStreak}</td>
                <td class="mono">${acc}%</td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

async function init() {
  renderLoading(root, 5);
  try {
    const [gr, us] = await Promise.all([api.list('gameRuns'), api.list('users')]);
    runs = gr;
    usersMap = new Map(us.map((u) => [u.id, u]));
    renderTable();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: init });
  }
}

sortSelect.addEventListener('change', renderTable);
classSelect.addEventListener('change', renderTable);
init();
