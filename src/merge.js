// Junta alterações feitas em aparelhos diferentes, item por item (mesclagem de três vias).
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const idList = (x) => Array.isArray(x) && x.every((e) => isObj(e) && e.id !== undefined && e.id !== null);
const porId = (l) => { const o = new Map(); (l || []).forEach((e) => o.set(String(e.id), e)); return o; };

export function mesclar(b, m, t, d = 0) {
  if (eq(m, b)) return t;
  if (eq(t, b) || eq(m, t)) return m;
  if (d > 4) return m;
  if (idList(m) && idList(t) && (b === undefined || b === null || idList(b))) {
    const B = porId(b), M = porId(m), T = porId(t);
    const out = [];
    m.forEach((e) => {
      const id = String(e.id);
      if (T.has(id)) out.push(B.has(id) ? mesclar(B.get(id), e, T.get(id), d + 1) : e);
      else if (!B.has(id) || !eq(B.get(id), e)) out.push(e); // novo meu, ou eu alterei o que o outro apagou
    });
    t.forEach((e) => { const id = String(e.id); if (!M.has(id) && !B.has(id)) out.push(e); }); // novo do outro aparelho
    return out;
  }
  if (isObj(m) && isObj(t)) {
    const base = isObj(b) ? b : {};
    const out = {};
    new Set([...Object.keys(m), ...Object.keys(t)]).forEach((k) => {
      const inM = k in m, inT = k in t, inB = k in base;
      if (inM && inT) out[k] = mesclar(base[k], m[k], t[k], d + 1);
      else if (inM) { if (!(inB && eq(m[k], base[k]))) out[k] = m[k]; }
      else if (!inB || !eq(t[k], base[k])) out[k] = t[k];
    });
    return out;
  }
  return m;
}

export function mesclarTexto(b, m, t) {
  if (t === null || t === undefined) return m;
  if (m === t || b === t) return m;
  try {
    const pb = b === null || b === undefined ? undefined : JSON.parse(b);
    return JSON.stringify(mesclar(pb, JSON.parse(m), JSON.parse(t)));
  } catch (e) { return m; }
}
