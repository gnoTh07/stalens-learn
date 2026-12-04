// Tầng dữ liệu kép cho StatLens Learn:
// 1. Ưu tiên JSON Server (http://localhost:3000) nếu đang chạy local
// 2. Tự động fallback sang LocalStorage (seed từ db.json) khi chạy tĩnh / GitHub Pages
import { dbUrl } from './paths.js';

const JSON_SERVER_BASE = 'http://localhost:3000';
const STORAGE_KEY = 'statlens:db';
const SIMULATED_DELAY_MS = 160;

let modePromise = null;
let cachedDb = null;

function delay(ms = SIMULATED_DELAY_MS) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function detectMode() {
  if (modePromise) return modePromise;
  modePromise = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 700);
    try {
      const res = await fetch(`${JSON_SERVER_BASE}/gameConfig`, {
        method: 'GET',
        signal: controller.signal
      });
      clearTimeout(timer);
      if (res.ok) return 'server';
    } catch {
      clearTimeout(timer);
    }
    return 'local';
  })();
  return modePromise;
}

async function fetchSeedDb() {
  const res = await fetch(dbUrl(), { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Không tải được db.json (HTTP ${res.status})`);
  }
  return res.json();
}

async function ensureLocalDb() {
  if (cachedDb) return cachedDb;
  const seed = await fetchSeedDb();
  const seedVersion = seed?.meta?.seedVersion ?? 1;

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.meta?.seedVersion === seedVersion) {
        cachedDb = parsed;
        return cachedDb;
      }
    }
  } catch {
    // Nếu LocalStorage bị lỗi parse thì reseed lại từ db.json
  }

  cachedDb = structuredClone(seed);
  saveLocalDb(cachedDb);
  return cachedDb;
}

function saveLocalDb(db) {
  cachedDb = db;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn('Không thể ghi vào LocalStorage (có thể vượt quota):', err);
  }
}

function applyQuery(items, { filter, sort, q } = {}) {
  let result = Array.isArray(items) ? [...items] : [];

  if (filter && typeof filter === 'object') {
    for (const [k, v] of Object.entries(filter)) {
      if (v === undefined || v === null || v === '') continue;
      result = result.filter((item) => String(item[k]) === String(v));
    }
  }

  if (q && String(q).trim() !== '') {
    const needle = String(q).trim().toLowerCase();
    result = result.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(needle)
    );
  }

  if (sort) {
    const desc = sort.startsWith('-');
    const field = desc ? sort.slice(1) : sort;
    result.sort((a, b) => {
      const va = a[field];
      const vb = b[field];
      if (va === vb) return 0;
      if (va === undefined || va === null) return 1;
      if (vb === undefined || vb === null) return -1;
      if (typeof va === 'number' && typeof vb === 'number') {
        return desc ? vb - va : va - vb;
      }
      return desc
        ? String(vb).localeCompare(String(va), 'vi')
        : String(va).localeCompare(String(vb), 'vi');
    });
  }

  return result;
}

function nextId(list) {
  if (!Array.isArray(list) || list.length === 0) return 1;
  const numericIds = list
    .map((x) => Number(x.id))
    .filter((n) => Number.isFinite(n));
  if (numericIds.length === list.length) {
    return Math.max(...numericIds) + 1;
  }
  return `id-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
}

export const api = {
  async getMode() {
    return detectMode();
  },

  async list(entity, options = {}) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch(`${JSON_SERVER_BASE}/${entity}`);
      if (!res.ok) throw new Error(`Lỗi tải ${entity} (HTTP ${res.status})`);
      const data = await res.json();
      return Array.isArray(data) ? applyQuery(data, options) : data;
    }

    await delay();
    const db = await ensureLocalDb();
    const data = db[entity];
    if (Array.isArray(data)) {
      return structuredClone(applyQuery(data, options));
    }
    return structuredClone(data ?? null);
  },

  async get(entity, id) {
    const mode = await detectMode();
    if (mode === 'server') {
      const url = id !== undefined ? `${JSON_SERVER_BASE}/${entity}/${id}` : `${JSON_SERVER_BASE}/${entity}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Không tìm thấy ${entity}/${id}`);
      return res.json();
    }

    await delay(100);
    const db = await ensureLocalDb();
    const col = db[entity];
    if (id === undefined) {
      return structuredClone(col ?? null);
    }
    if (!Array.isArray(col)) return structuredClone(col ?? null);
    const found = col.find((item) => String(item.id) === String(id));
    if (!found) throw new Error(`Không tìm thấy ${entity} với id=${id}`);
    return structuredClone(found);
  },

  async create(entity, payload) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch(`${JSON_SERVER_BASE}/${entity}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error(`Không thể tạo ${entity}`);
      return res.json();
    }

    await delay();
    const db = await ensureLocalDb();
    if (!Array.isArray(db[entity])) db[entity] = [];
    const item = {
      ...structuredClone(payload),
      id: payload.id !== undefined ? payload.id : nextId(db[entity])
    };
    db[entity].push(item);
    saveLocalDb(db);
    return structuredClone(item);
  },

  async update(entity, id, patch) {
    const mode = await detectMode();
    if (mode === 'server') {
      const url = id !== undefined && id !== null
        ? `${JSON_SERVER_BASE}/${entity}/${id}`
        : `${JSON_SERVER_BASE}/${entity}`;
      const res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch)
      });
      if (!res.ok) throw new Error(`Không thể cập nhật ${entity}`);
      return res.json();
    }

    await delay();
    const db = await ensureLocalDb();
    if (id === undefined || id === null) {
      // Cập nhật singleton object (ví dụ gameConfig)
      db[entity] = { ...(db[entity] || {}), ...structuredClone(patch) };
      saveLocalDb(db);
      return structuredClone(db[entity]);
    }
    if (!Array.isArray(db[entity])) throw new Error(`Entity ${entity} không phải danh sách`);
    const idx = db[entity].findIndex((item) => String(item.id) === String(id));
    if (idx === -1) throw new Error(`Không tìm thấy ${entity}/${id}`);
    db[entity][idx] = { ...db[entity][idx], ...structuredClone(patch) };
    saveLocalDb(db);
    return structuredClone(db[entity][idx]);
  },

  async remove(entity, id) {
    const mode = await detectMode();
    if (mode === 'server') {
      const res = await fetch(`${JSON_SERVER_BASE}/${entity}/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`Không thể xóa ${entity}/${id}`);
      return true;
    }

    await delay();
    const db = await ensureLocalDb();
    if (!Array.isArray(db[entity])) return false;
    db[entity] = db[entity].filter((item) => String(item.id) !== String(id));
    saveLocalDb(db);
    return true;
  },

  async resetLocalDb() {
    localStorage.removeItem(STORAGE_KEY);
    cachedDb = null;
    return ensureLocalDb();
  }
};
