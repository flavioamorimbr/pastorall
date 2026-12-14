// Lembretes do Pastorall: roda a cada 10 minutos (pg_cron) e envia notificações push.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { enviarPush, gerarChaves } from './webpush.ts';

const SB_URL = Deno.env.get('SUPABASE_URL')!;
const SB_SERVICE = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const sb = createClient(SB_URL, SB_SERVICE, { auth: { persistSession: false } });
const TZ = -4; // Cuiabá
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-cron-token' };

type Push = { tag: string; title: string; body: string; at: number; url?: string };

const pad = (n: number) => String(n).padStart(2, '0');
const localNow = () => new Date(Date.now() + TZ * 3600e3); // campos UTC = hora local
const isoOf = (d: Date) => d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
const at = (iso: string, hhmm: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10), +(hhmm || '00:00').slice(0, 2), +(hhmm || '00:00').slice(3, 5)) - TZ * 3600e3;
const addDays = (iso: string, n: number) => { const d = new Date(Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) + n)); return isoOf(d); };
const hora = (h: string) => h ? h.replace(':', 'h').replace('h00', 'h') : '';
const parse = (v: string | null, d: any) => { try { const x = JSON.parse(v || 'null'); return x ?? d; } catch { return d; } };

const expand = (list: any[], de: string, ate: string) => { const out: any[] = []; (list || []).forEach((x) => { if (!x || !x.data) return; if (!x.rep) { if (x.data >= de && x.data <= ate) out.push(x); return; } const lim = x.ate && x.ate < ate ? x.ate : ate; const dia0 = +x.data.slice(8, 10); let d = x.data, n = 0; while (d <= lim && n < 1200) { if (d >= de) out.push(Object.assign({}, x, { data: d })); n++; if (x.rep === 'semanal') d = addDays(d, 7); else if (x.rep === 'quinzenal') d = addDays(d, 14); else { const y = +d.slice(0, 4), m = +d.slice(5, 7); const nm = m === 12 ? 1 : m + 1, ny = m === 12 ? y + 1 : y; const last = new Date(Date.UTC(ny, nm, 0)).getUTCDate(); d = ny + '-' + pad(nm) + '-' + pad(Math.min(dia0, last)); } } }); return out; };

function lembretes(kv: Record<string, string>): Push[] {
  const today = isoOf(localNow()), tomorrow = addDays(today, 1);
  const out: Push[] = [];
  const comp = parse(kv['pastorall-compromissos'], []) as any[];
  const today0 = isoOf(localNow());
  const ativ = expand(parse(kv['pastorall-atividades'], []) as any[], today0, addDays(today0, 1));
  const pes = expand(parse(kv['pastorall-pessoal'], []) as any[], today0, addDays(today0, 1));
  const tar = parse(kv['pastorall-tarefas'], []) as any[];
  const memb = parse(kv['pastorall-membros'], []) as any[];
  const anivM = parse(kv['pastorall-aniv-manual'], []) as any[];
  const idx = parse(kv['pastorall-sermoes-index'], []) as any[];
  const lits = parse(kv['pastorall-liturgias'], {}) as Record<string, any>;
  const docs = parse(kv['pastorall-esbocos'], {}) as Record<string, any>;
  const datasI = parse(kv['pastorall-datas'], []) as any[];

  // 1 hora antes de cada compromisso com horário
  const antes = (lista: any[], pref: string, titulo: (x: any) => string) => lista.forEach((x) => {
    if (!x || !x.data || !x.hora || x.feito || x.data < today || x.data > tomorrow) return;
    out.push({ tag: `${pref}-${x.id}-${x.data}-${x.hora}`, title: 'Daqui a 1 hora · ' + hora(x.hora), body: titulo(x) + (x.local ? ' · ' + x.local : ''), at: at(x.data, x.hora) - 3600e3 });
  });
  antes(comp, 'comp', (x) => [x.pessoa, x.motivo].filter(Boolean).join(' · ') || 'Compromisso pastoral');
  antes(ativ, 'ativ', (x) => x.titulo || 'Atividade da igreja');
  antes(pes, 'pes', (x) => x.titulo || 'Compromisso pessoal');

  // anotações com lembrete, às 8h
  const LB: Record<string, number> = { d0: 0, d1: 1, d7: 7 };
  tar.forEach((t) => {
    if (!t || t.feito || !t.prazo || !(t.lembrete in LB)) return;
    const dia = addDays(t.prazo, -LB[t.lembrete]);
    if (dia !== today) return;
    out.push({ tag: `tar-${t.id}-${dia}`, title: LB[t.lembrete] === 0 ? 'Anotação para hoje' : 'Anotação: prazo ' + t.prazo.slice(8, 10) + '/' + t.prazo.slice(5, 7), body: t.titulo || 'Anotação', at: at(dia, t.hora && LB[t.lembrete] === 0 ? t.hora : '08:00') - (t.hora && LB[t.lembrete] === 0 ? 3600e3 : 0) });
  });

  // resumo do dia, às 7h
  const md = today.slice(5);
  const anivs: string[] = memb.filter((m) => m && m.nascimento && m.nascimento.slice(5) === md && (!m.situacao || m.situacao === 'ativo')).map((m) => m.nome)
    .concat(anivM.filter((m) => m && m.nascimento && m.nascimento.slice(5) === md).map((m) => m.nome));
  const hojeItens = [...comp.filter((x) => x && x.data === today && !x.feito), ...ativ.filter((x) => x && x.data === today), ...pes.filter((x) => x && x.data === today)];
  const cultoHoje = idx.filter((r) => r && r.iso === today);
  const partes: string[] = [];
  if (cultoHoje.length) partes.push(cultoHoje.length === 1 ? 'Você prega hoje: ' + ((docs[cultoHoje[0].key] || {}).titulo || cultoHoje[0].title || 'culto') : cultoHoje.length + ' cultos hoje');
  if (hojeItens.length) partes.push(hojeItens.length + (hojeItens.length === 1 ? ' compromisso' : ' compromissos'));
  const TIPO: Record<string, string> = { aniversario: 'Aniversário', casamento: 'Aniversário de casamento', comemorativa: 'Data especial' };
  datasI.filter((d) => d && d.data && d.data.slice(5) === md).forEach((d) => { if (d.tipo === 'aniversario') anivs.push(d.nome); else partes.push((TIPO[d.tipo] || 'Data') + ': ' + (d.nome || '')); });
  if (anivs.length) partes.push('Aniversário: ' + anivs.slice(0, 3).join(', ') + (anivs.length > 3 ? ' e mais ' + (anivs.length - 3) : ''));
  if (partes.length) out.push({ tag: `resumo-${today}`, title: 'Bom dia! Seu dia no Pastorall', body: partes.join(' · '), at: at(today, '07:00') });

  // véspera de aniversários e datas (todo ano), às 19h
  const mdAm = tomorrow.slice(5);
  const amanha = memb.filter((m) => m && m.nascimento && m.nascimento.slice(5) === mdAm && (!m.situacao || m.situacao === 'ativo')).map((m) => 'aniversário de ' + m.nome)
    .concat(anivM.filter((m) => m && m.nascimento && m.nascimento.slice(5) === mdAm).map((m) => 'aniversário de ' + m.nome))
    .concat(datasI.filter((d) => d && d.data && d.data.slice(5) === mdAm).map((d) => (d.tipo === 'casamento' ? 'aniversário de casamento de ' : d.tipo === 'aniversario' ? 'aniversário de ' : '') + (d.nome || 'data especial')));
  if (amanha.length) out.push({ tag: `vespera-${tomorrow}`, title: 'Amanhã', body: amanha.slice(0, 4).join(' · ') + (amanha.length > 4 ? ' e mais ' + (amanha.length - 4) : ''), at: at(today, '19:00') });

  // véspera de culto sem ordem pronta, às 18h
  idx.filter((r) => r && r.iso === tomorrow).forEach((r) => {
    const l = lits[r.key];
    if (l && (l.status === 'pronta' || l.status === 'enviada')) return;
    out.push({ tag: `lit-${r.key}`, title: 'Ordem de culto de amanhã', body: (r.label || 'Culto') + ': ' + (l ? 'ainda em rascunho' : 'ainda não montada') + '. Revise e avise a equipe.', at: at(today, '18:00') });
  });
  const agente = parse(kv['pastorall-agente'], {}) as any;
  ((agente && agente.ag) || []).forEach((g: any) => {
    if (!g || g.st !== 'agendada' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(g.quando || '')) return;
    out.push({ at: at(g.quando.slice(0, 10), g.quando.slice(11, 16)), tag: 'ag-' + g.id, title: 'Hora de enviar', body: (g.titulo || 'Mensagem') + (g.para && !g.livre ? ' · ' + g.para : '') + '. Toque para abrir a mensagem pronta.', url: '/?agente=' + encodeURIComponent(g.id) });
  });
  return out;
}

let CH = { pub: '', priv: '', sub: '' };
async function segredos() {
  const { data } = await sb.from('pastorall_secrets').select('k,v');
  const s: Record<string, string> = {};
  (data || []).forEach((r: any) => { s[r.k] = r.v; });
  if (!s.vapid_public || !s.vapid_private) {
    const k = await gerarChaves();
    await sb.from('pastorall_secrets').upsert([{ k: 'vapid_public', v: k.publicKey }, { k: 'vapid_private', v: k.privateKey }], { onConflict: 'k' });
    s.vapid_public = k.publicKey; s.vapid_private = k.privateKey;
  }
  CH = { pub: s.vapid_public, priv: s.vapid_private, sub: 'mailto:contato@pastorall.app' };
  return s;
}

const ERROS: string[] = [];
async function enviar(userId: string, p: { title: string; body: string; tag?: string; url?: string }, endpoint?: string) {
  let qy = sb.from('pastorall_push').select('endpoint,subscription').eq('user_id', userId);
  if (endpoint) qy = qy.eq('endpoint', endpoint);
  const { data: subs } = await qy;
  let ok = 0;
  for (const s of subs || []) {
    try {
      const r = await enviarPush(s.subscription, JSON.stringify({ title: p.title, body: p.body, tag: p.tag, url: p.url || '/' }), CH);
      if (r.status >= 200 && r.status < 300) ok++;
      else { ERROS.push(r.status + ' ' + r.texto); if (r.status === 404 || r.status === 410) await sb.from('pastorall_push').delete().eq('endpoint', s.endpoint); }
    } catch (e: any) { ERROS.push(String(e && e.message || e).slice(0, 300)); console.error('push falhou', e); }
  }
  return ok;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  ERROS.length = 0;
  const s = await segredos();
  let body: any = {};
  try { body = await req.json(); } catch { body = {}; }

  if (body.acao === 'chave') return new Response(JSON.stringify({ chave: s.vapid_public }), { headers: { ...cors, 'Content-Type': 'application/json' } });

  if (body.acao === 'teste') {
    const jwt = (req.headers.get('Authorization') || '').replace('Bearer ', '');
    const { data } = await sb.auth.getUser(jwt);
    if (!data || !data.user) return new Response('não autorizado', { status: 401, headers: cors });
    const n = await enviar(data.user.id, { title: 'Pastorall', body: 'Tudo certo! Os lembretes vão chegar neste aparelho.', tag: 'teste' }, typeof body.endpoint === 'string' ? body.endpoint : undefined);
    return new Response(JSON.stringify({ enviados: n, erros: ERROS }), { headers: { ...cors, 'Content-Type': 'application/json' } });
  }

  if (!s.cron_token || req.headers.get('x-cron-token') !== s.cron_token) return new Response('não autorizado', { status: 401, headers: cors });
  if (body.acao === 'diag') {
    const { data: ds } = await sb.from('pastorall_push').select('user_id');
    let n = 0; for (const u of [...new Set((ds || []).map((d: any) => d.user_id))]) n += await enviar(u as string, { title: 'Pastorall', body: 'Teste de lembrete.', tag: 'teste' });
    return new Response(JSON.stringify({ enviados: n, erros: ERROS }), { headers: { ...cors, 'Content-Type': 'application/json' } });
  }
  const { data: donos } = await sb.from('pastorall_push').select('user_id');
  const users = [...new Set((donos || []).map((d: any) => d.user_id))];
  const agora = Date.now();
  let total = 0;
  for (const uid of users) {
    const { data: rows } = await sb.from('pastorall_kv').select('key,value').eq('user_id', uid);
    const kv: Record<string, string> = {};
    (rows || []).forEach((r: any) => { kv[r.key] = r.value; });
    const devidos = lembretes(kv).filter((p) => p.at <= agora && p.at > agora - 40 * 60e3);
    for (const p of devidos) {
      const { error } = await sb.from('pastorall_push_log').insert({ user_id: uid, tag: p.tag });
      if (error) continue; // já enviado
      total += await enviar(uid, p);
    }
  }
  await sb.from('pastorall_push_log').delete().lt('sent_at', new Date(agora - 30 * 864e5).toISOString());
  return new Response(JSON.stringify({ usuarios: users.length, enviados: total }), { headers: { ...cors, 'Content-Type': 'application/json' } });
});
