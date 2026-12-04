// Quản lý Ngân hàng câu hỏi Mini Game (CRUD + Validate simulation/bayesHint + Chạy thử mô phỏng 10.000 lần)
import { api } from '../api.js';
import { mulberry32 } from '../games/rng.js';
import { runSimulation } from '../games/simulators.js';
import { renderLoading, renderEmpty, renderError, escapeHtml, clearFormErrors, setFieldError, confirmDialog, toast } from '../ui.js';

const root = document.getElementById('qb-root');
const searchIn = document.getElementById('qb-search');
const lessonSel = document.getElementById('qb-lesson');
const diffSel = document.getElementById('qb-diff');
const statusSel = document.getElementById('qb-status');
const modal = document.getElementById('qb-modal');
const form = document.getElementById('qb-form');
const simOut = document.getElementById('sim-test-output');

let questions = [];

for (let i = 1; i <= 14; i++) {
  const o = document.createElement('option');
  o.value = String(i);
  o.textContent = `Bài ${i}`;
  lessonSel.appendChild(o);
}

function openModal(q = null) {
  clearFormErrors(form);
  form.reset();
  simOut.classList.add('hidden');
  form.editingId.value = q ? q.id : '';
  form.lessonId.value = q?.lessonId || 1;
  form.sectionKey.value = q?.sectionKey || '1.1';
  form.difficulty.value = String(q?.difficulty || 1);
  form.answer.value = q?.answer || 'A';
  form.stem.value = q?.stem || '';
  form.optA.value = q?.options?.find((o) => o.id === 'A')?.text || '';
  form.optB.value = q?.options?.find((o) => o.id === 'B')?.text || '';
  form.optC.value = q?.options?.find((o) => o.id === 'C')?.text || '';
  form.optD.value = q?.options?.find((o) => o.id === 'D')?.text || '';
  form.solution.value = q?.solution || '';
  form.realLife.value = q?.realLife || '';
  form.simulation.value = q?.simulation ? JSON.stringify(q.simulation, null, 2) : '';
  form.bayesClue.value = q?.bayesHint?.clue || '';
  form.bayesExp.value = q?.bayesHint?.explanation || '';
  const elims = q?.bayesHint?.eliminable || [];
  form.querySelectorAll('input[name="elim"]').forEach((cb) => {
    cb.checked = elims.includes(cb.value);
  });
  document.getElementById('qb-modal-title').textContent = q ? `Sửa câu hỏi ${q.id}` : 'Thêm câu hỏi mới';
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.add('hidden');
  modal.setAttribute('aria-hidden', 'true');
}

// Chạy thử mô phỏng 10.000 lần ngay trong modal để giảng viên kiểm chứng expected
document.getElementById('btn-test-sim').addEventListener('click', () => {
  simOut.classList.remove('hidden');
  const raw = form.simulation.value.trim();
  if (!raw) {
    simOut.className = 'alert alert-warning mt-2';
    simOut.textContent = 'Chưa nhập cấu hình Simulation JSON.';
    return;
  }
  try {
    const spec = JSON.parse(raw);
    const res = runSimulation(spec, 10000, mulberry32('teacher-preview'));
    const exp = Number(spec.expected);
    const diff = Number.isFinite(exp) ? Math.abs(res.estimate - exp) : null;
    const pass = diff !== null && diff <= 0.015;
    simOut.className = `alert ${pass ? 'alert-success' : 'alert-warning'} mt-2 mono`;
    simOut.textContent = `10.000 lần thử: estimate = ${res.estimate.toFixed(4)} (${res.hits}/10000)${diff !== null ? ` | expected = ${exp.toFixed(4)} | lệch = ${diff.toFixed(4)}` : ''}`;
  } catch (err) {
    simOut.className = 'alert alert-danger mt-2';
    simOut.textContent = `Lỗi mô phỏng: ${err.message}`;
  }
});

function renderTable() {
  const qText = searchIn.value.trim().toLowerCase();
  const lf = lessonSel.value;
  const df = diffSel.value;
  const sf = statusSel.value;

  const list = questions.filter((q) => {
    if (lf !== 'all' && String(q.lessonId) !== lf) return false;
    if (df !== 'all' && String(q.difficulty) !== df) return false;
    if (sf !== 'all' && (q.status || 'active') !== sf) return false;
    if (qText && !`${q.id} ${q.stem}`.toLowerCase().includes(qText)) return false;
    return true;
  });

  if (list.length === 0) {
    renderEmpty(root, { title: 'Không tìm thấy câu hỏi nào', message: 'Hãy thử đổi bộ lọc hoặc thêm câu hỏi mới.' });
    return;
  }

  root.innerHTML = `
    <div class="table-wrap"><table class="data-table">
      <thead><tr><th>Mã</th><th>Bài / Mục</th><th>Độ khó</th><th>Đề bài</th><th>Trợ giúp</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
      <tbody>
        ${list.map((q) => `
          <tr>
            <td class="mono text-xs">${escapeHtml(q.id)}</td>
            <td>Bài ${q.lessonId} (${escapeHtml(q.sectionKey)})</td>
            <td>${'★'.repeat(q.difficulty || 1)}</td>
            <td class="text-xs">${escapeHtml(q.stem.slice(0, 95))}${q.stem.length > 95 ? '…' : ''}</td>
            <td>
              ${q.simulation ? '<span class="badge badge-primary">Sim</span>' : ''}
              ${q.bayesHint ? '<span class="badge badge-info">Bayes</span>' : ''}
            </td>
            <td><span class="badge ${q.status === 'disabled' ? 'badge-danger' : 'badge-success'}">${q.status === 'disabled' ? 'Vô hiệu hóa' : 'Hoạt động'}</span></td>
            <td>
              <div class="row">
                <button type="button" class="btn btn-outline btn-sm" data-edit="${escapeHtml(q.id)}">Sửa</button>
                <button type="button" class="btn btn-secondary btn-sm" data-toggle="${escapeHtml(q.id)}">${q.status === 'disabled' ? 'Bật' : 'Tắt'}</button>
                <button type="button" class="btn btn-ghost btn-sm" data-del="${escapeHtml(q.id)}">Xóa</button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table></div>
  `;

  root.querySelectorAll('[data-edit]').forEach((b) => {
    b.addEventListener('click', () => openModal(questions.find((q) => q.id === b.dataset.edit)));
  });
  root.querySelectorAll('[data-toggle]').forEach((b) => {
    b.addEventListener('click', async () => {
      const q = questions.find((x) => x.id === b.dataset.toggle);
      const next = q.status === 'disabled' ? 'active' : 'disabled';
      await api.update('quizQuestions', q.id, { status: next });
      toast(`Đã chuyển câu ${q.id} sang trạng thái ${next}.`, 'info');
      load();
    });
  });
  root.querySelectorAll('[data-del]').forEach((b) => {
    b.addEventListener('click', async () => {
      const ok = await confirmDialog({ title: 'Xóa câu hỏi?', message: `Xóa vĩnh viễn câu hỏi ${b.dataset.del}?`, danger: true });
      if (!ok) return;
      await api.remove('quizQuestions', b.dataset.del);
      toast('Đã xóa câu hỏi.', 'info');
      load();
    });
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  clearFormErrors(form);
  const stem = form.stem.value.trim();
  const ans = form.answer.value;
  let simObj = null;
  let ok = true;

  if (stem.length < 10) {
    setFieldError(form.stem, 'Đề bài cần ít nhất 10 ký tự.');
    ok = false;
  }

  const rawSim = form.simulation.value.trim();
  if (rawSim) {
    try {
      simObj = JSON.parse(rawSim);
      const validTypes = ['dice', 'coin', 'urn', 'binomial', 'poisson', 'normal', 'custom'];
      if (!validTypes.includes(simObj.type)) {
        setFieldError(form.simulation, `Loại simulation phải thuộc: ${validTypes.join(', ')}`);
        ok = false;
      }
    } catch {
      setFieldError(form.simulation, 'JSON cấu hình simulation không hợp lệ.');
      ok = false;
    }
  }

  const clue = form.bayesClue.value.trim();
  const elims = Array.from(form.querySelectorAll('input[name="elim"]:checked')).map((c) => c.value);
  let bayesObj = null;
  if (clue) {
    if (elims.includes(ans)) {
      document.getElementById('err-qb-elim').textContent = `Không được chọn đáp án đúng (${ans}) trong danh sách loại trừ!`;
      ok = false;
    } else if (elims.length === 0) {
      document.getElementById('err-qb-elim').textContent = 'Hãy chọn ít nhất 1 đáp án vô lý có thể loại.';
      ok = false;
    } else {
      bayesObj = { clue, eliminable: elims, explanation: form.bayesExp.value.trim() || clue };
    }
  }

  if (!simObj && !bayesObj) {
    setFieldError(form.simulation, 'Mỗi câu hỏi cần có ít nhất Simulation hoặc Gợi ý Bayes.');
    ok = false;
  }
  if (!ok) return;

  const editingId = form.editingId.value;
  const payload = {
    lessonId: Number(form.lessonId.value),
    sectionKey: form.sectionKey.value.trim(),
    difficulty: Number(form.difficulty.value),
    stem,
    options: [
      { id: 'A', text: form.optA.value.trim() },
      { id: 'B', text: form.optB.value.trim() },
      { id: 'C', text: form.optC.value.trim() },
      { id: 'D', text: form.optD.value.trim() }
    ],
    answer: ans,
    solution: form.solution.value.trim(),
    realLife: form.realLife.value.trim(),
    simulation: simObj,
    bayesHint: bayesObj,
    status: 'active'
  };

  if (editingId) {
    await api.update('quizQuestions', editingId, payload);
    toast(`Đã cập nhật câu hỏi ${editingId}!`, 'success');
  } else {
    const newId = `q-${payload.lessonId}-${Date.now().toString().slice(-4)}`;
    await api.create('quizQuestions', { id: newId, ...payload });
    toast(`Đã thêm câu hỏi ${newId}!`, 'success');
  }
  closeModal();
  load();
});

document.getElementById('btn-add-q').addEventListener('click', () => openModal(null));
document.getElementById('qb-close').addEventListener('click', closeModal);
document.getElementById('qb-cancel').addEventListener('click', closeModal);
[searchIn, lessonSel, diffSel, statusSel].forEach((el) => el.addEventListener('input', renderTable));

async function load() {
  renderLoading(root, 5);
  try {
    questions = await api.list('quizQuestions');
    renderTable();
  } catch (err) {
    renderError(root, { message: err.message, onRetry: load });
  }
}

load();
