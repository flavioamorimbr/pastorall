// Armazenamento: mesma interface do localStorage, sincronizado com o Supabase.
const LOCAL_ONLY = { 'pastorall-ir': 1, 'pastorall-liturgia-atual': 1 };
const CACHE = 'pastorall-cache-v1';

export function createStore(sb, userId, onStatus) {
  const map = new Map();
  try { const c = JSON.parse(window.localStorage.getItem(CACHE + ':' + userId) || '{}'); Object.keys(c).forEach((k) => map.set(k, c[k])); } catch (e) {}
  const dirty = new Set();
  let timer = null;
  const persistLocal = () => { try { window.localStorage.setItem(CACHE + ':' + userId, JSON.stringify(Object.fromEntries(map))); } catch (e) {} };
  const flush = async () => {
    timer = null;
    if (!dirty.size) return;
    const keys = [...dirty]; dirty.clear();
    const rows = keys.map((k) => ({ user_id: userId, key: k, value: map.has(k) ? map.get(k) : null, updated_at: new Date().toISOString() }));
    onStatus && onStatus('salvando');
    const { error } = await sb.from('pastorall_kv').upsert(rows, { onConflict: 'user_id,key' });
    if (error) { keys.forEach((k) => dirty.add(k)); onStatus && onStatus('erro'); schedule(8000); } else onStatus && onStatus(dirty.size ? 'salvando' : 'salvo');
  };
  const schedule = (ms) => { if (timer) clearTimeout(timer); timer = setTimeout(flush, ms); };
  const api = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { v = String(v); if (map.get(k) === v) return; map.set(k, v); persistLocal(); if (!LOCAL_ONLY[k]) { dirty.add(k); schedule(600); } },
    removeItem: (k) => { if (!map.has(k)) return; map.delete(k); persistLocal(); if (!LOCAL_ONLY[k]) { dirty.add(k); schedule(600); } },
    key: (i) => [...map.keys()][i] ?? null,
    get length() { return map.size; },
    clear: () => { [...map.keys()].forEach((k) => api.removeItem(k)); },
    flush,
    pending: () => dirty.size > 0,
    async pull() {
      const { data, error } = await sb.from('pastorall_kv').select('key,value');
      if (error) throw error;
      const seen = new Set();
      (data || []).forEach((r) => { seen.add(r.key); if (dirty.has(r.key)) return; if (r.value === null) map.delete(r.key); else map.set(r.key, r.value); });
      [...map.keys()].forEach((k) => { if (!seen.has(k) && !dirty.has(k) && !LOCAL_ONLY[k]) map.delete(k); });
      persistLocal();
      return (data || []).length;
    }
  };
  window.addEventListener('pagehide', () => { if (dirty.size) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty.size) flush(); });
  return api;
}
