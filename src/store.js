// Armazenamento: mesma interface do localStorage, sincronizado com o Supabase.
import { mesclarTexto } from './merge.js';
const LOCAL_ONLY = { 'pastorall-ir': 1, 'pastorall-liturgia-atual': 1 };
const CACHE = 'pastorall-cache-v1';

export function createStore(sb, userId, onStatus, onExterno) {
  const map = new Map();
  const base = new Map();
  try { const bb = JSON.parse(window.localStorage.getItem(CACHE + ':base:' + userId) || '{}'); Object.keys(bb).forEach((k) => base.set(k, bb[k])); } catch (e) {}
  const persistBase = () => { try { window.localStorage.setItem(CACHE + ':base:' + userId, JSON.stringify(Object.fromEntries(base))); } catch (e) {} };
  try { const c = JSON.parse(window.localStorage.getItem(CACHE + ':' + userId) || '{}'); Object.keys(c).forEach((k) => map.set(k, c[k])); } catch (e) {}
  const dirty = new Set();
  let timer = null;
  const persistLocal = () => { try { window.localStorage.setItem(CACHE + ':' + userId, JSON.stringify(Object.fromEntries(map))); } catch (e) {} };
  const flush = async () => {
    timer = null;
    if (!dirty.size) return;
    const keys = [...dirty]; dirty.clear();
    onStatus && onStatus('salvando');
    // traz a versão do servidor para juntar com o que mudou em outro aparelho
    const { data: srv, error: e1 } = await sb.from('pastorall_kv').select('key,value').in('key', keys);
    if (e1) { keys.forEach((k) => dirty.add(k)); onStatus && onStatus('erro'); schedule(8000); return; }
    const S = new Map((srv || []).map((r) => [r.key, r.value]));
    let externo = false;
    const rows = keys.map((k) => {
      let v = map.has(k) ? map.get(k) : null;
      if (S.has(k) && base.has(k) && S.get(k) !== base.get(k) && v !== null) {
        const junto = mesclarTexto(base.get(k), v, S.get(k));
        if (junto !== v) { v = junto; map.set(k, v); externo = true; }
      }
      return { user_id: userId, key: k, value: v, updated_at: new Date().toISOString() };
    });
    const { error } = await sb.from('pastorall_kv').upsert(rows, { onConflict: 'user_id,key' });
    if (error) { keys.forEach((k) => dirty.add(k)); onStatus && onStatus('erro'); schedule(8000); return; }
    rows.forEach((r) => base.set(r.key, r.value)); persistBase(); persistLocal();
    onStatus && onStatus(dirty.size ? 'salvando' : 'salvo');
    if (externo && onExterno) onExterno();
  };
  const schedule = (ms) => { if (timer) clearTimeout(timer); timer = setTimeout(flush, ms); };
  let avT = null;
  const avisar = () => { if (avT) clearTimeout(avT); avT = setTimeout(() => { try { window.dispatchEvent(new Event('pastorall-mudou')); } catch (e) {} }, 250); };
  const api = {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => { v = String(v); if (map.get(k) === v) return; map.set(k, v); persistLocal(); if (!LOCAL_ONLY[k]) { dirty.add(k); schedule(600); avisar(); } },
    removeItem: (k) => { if (!map.has(k)) return; map.delete(k); persistLocal(); if (!LOCAL_ONLY[k]) { dirty.add(k); schedule(600); avisar(); } },
    key: (i) => [...map.keys()][i] ?? null,
    get length() { return map.size; },
    clear: () => { [...map.keys()].forEach((k) => api.removeItem(k)); },
    flush,
    pending: () => dirty.size > 0,
    snapshot: () => Object.fromEntries([...map.entries()].filter(([k]) => !LOCAL_ONLY[k])),
    replaceAll: (obj) => { [...map.keys()].forEach((k) => { if (!LOCAL_ONLY[k] && !(k in obj)) { map.delete(k); dirty.add(k); } }); Object.keys(obj).forEach((k) => { const v = typeof obj[k] === 'string' ? obj[k] : JSON.stringify(obj[k]); if (map.get(k) !== v) { map.set(k, v); dirty.add(k); } }); persistLocal(); return flush(); },
    async pull() {
      const { data, error } = await sb.from('pastorall_kv').select('key,value');
      if (error) throw error;
      const seen = new Set();
      (data || []).forEach((r) => { seen.add(r.key); if (dirty.has(r.key)) return; base.set(r.key, r.value); if (r.value === null) map.delete(r.key); else map.set(r.key, r.value); });
      [...map.keys()].forEach((k) => { if (!seen.has(k) && !dirty.has(k) && !LOCAL_ONLY[k]) map.delete(k); });
      persistLocal(); persistBase();
      return (data || []).length;
    }
  };
  window.addEventListener('pagehide', () => { if (dirty.size) flush(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty.size) flush(); });
  return api;
}
