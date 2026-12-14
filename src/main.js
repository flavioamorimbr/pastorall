import { h, render } from 'preact';
import { createClient } from '@supabase/supabase-js';
import { Host } from './runtime.js';
import { CSS, STORES } from './pages.js';
import { createStore } from './store.js';
import { pushState, ativarPush, testarPush, sincronizarPush } from './push.js';

const SUPABASE_URL = 'https://sydwzjxbvnqidvdzfuhe.supabase.co';
const SUPABASE_KEY = 'sb_publishable_94sL2HG-gp0PCmRotArJ5w_qNT-YjyE';
const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pastorall-auth' } });
window.PA_SB = sb;

// datas reais (o protótipo usava uma data fixa)
const hoje = () => new Date();
window.PA_TODAY = () => { const d = hoje(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
window.PA_Y = () => hoje().getFullYear();
window.PA_M = () => hoje().getMonth();
window.PA_D = () => hoje().getDate();

const style = document.createElement('style');
style.textContent = CSS;
document.head.appendChild(style);

const root = document.getElementById('app');
const VERDE = '#2D4038', LARANJA = '#D16F39';

function Login({ erro, carregando, onEntrar }) {
  const submit = (e) => { e.preventDefault(); const f = new FormData(e.target); onEntrar(String(f.get('email') || '').trim(), String(f.get('senha') || '')); };
  const inp = 'height: 46px; padding: 0 14px; border: 1px solid #E5E5E5; border-radius: 12px; font: inherit; font-size: 16px; color: #14231A; background: #FFFFFF; box-sizing: border-box; width: 100%';
  return h('div', { class: 'pa-login' },
    h('form', { onSubmit: submit, class: 'pa-login-card' },
      h('span', { class: 'pa-logo' }, h('span', { class: 'pa-logo-dot' }), h('span', null, 'Pastor', h('span', { style: 'color: ' + LARANJA }, 'all'))),
      h('h1', { style: 'margin: 0; font-size: 22px; font-weight: 700; color: ' + VERDE }, 'Entrar'),
      h('label', { class: 'pa-lab' }, 'E-mail', h('input', { name: 'email', type: 'email', autocomplete: 'username', style: inp })),
      h('label', { class: 'pa-lab' }, 'Senha', h('input', { name: 'senha', type: 'password', autocomplete: 'current-password', style: inp })),
      erro ? h('p', { role: 'alert', style: 'margin: 0; font-size: 14px; color: ' + LARANJA }, erro) : null,
      h('button', { type: 'submit', disabled: carregando, style: 'height: 48px; border: 0; border-radius: 12px; background: ' + LARANJA + '; color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer' }, carregando ? 'Entrando…' : 'Entrar'),
      h('p', { style: 'margin: 0; font-size: 13px; color: #5E6A62' }, 'Use o mesmo e-mail e senha de administrador do seu outro app.')
    ));
}

function Aviso({ texto, botao, onBotao, onFechar }) {
  return h('div', { class: 'pa-aviso', role: 'status' },
    h('span', { style: 'flex: 1; min-width: 0' }, texto),
    botao ? h('button', { type: 'button', class: 'pa-aviso-btn', onClick: onBotao }, botao) : null,
    h('button', { type: 'button', class: 'pa-aviso-x', 'aria-label': 'Fechar aviso', onClick: onFechar }, '×'));
}

let store = null, userId = null, appKey = 1, avisoPush = null, statusSync = '';

function seedVazio() {
  STORES.forEach((k) => store.setItem(k, '[]'));
  store.setItem('pastorall-agenda', JSON.stringify({ plans: {}, removed: {}, extras: [], ideias: [] }));
  store.setItem('pastorall-sermoes-index', '[]');
  store.setItem('pastorall-limpo', '1');
}

function App() {
  const aviso = avisoPush;
  return h('div', null,
    aviso ? h(Aviso, aviso) : null,
    statusSync === 'erro' ? h('div', { class: 'pa-sync' }, 'Sem conexão. Suas alterações serão salvas quando a internet voltar.') : null,
    h(Host, { key: 'main-' + appKey, page: 'Main', onUpdate: (logic, prev) => { if (prev && logic.state && prev.page !== logic.state.page) { document.body.classList.remove('pa-menu-aberto'); window.scrollTo(0, 0); } } }));
}

const draw = () => render(h(App), root);

async function testar() {
  avisoPush = { texto: 'Testando os lembretes neste aparelho…', onFechar: () => { avisoPush = null; draw(); } }; draw();
  const r = await testarPush(sb);
  avisoPush = { texto: r.msg || (r.ok ? 'Lembretes ativos.' : 'Não deu certo.'), onFechar: () => { avisoPush = null; draw(); } }; draw();
}

async function montarAviso() {
  const st = await pushState();
  const dispensado = window.localStorage.getItem('pa-aviso-push') === 'nao';
  if (dispensado || st === 'ativo' || st === 'negado') { avisoPush = null; return; }
  const fechar = () => { window.localStorage.setItem('pa-aviso-push', 'nao'); avisoPush = null; draw(); };
  if (st === 'instalar-iphone') avisoPush = { texto: 'Para receber lembretes no iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”. Abra o Pastorall por lá.', onFechar: fechar };
  else if (st === 'sem-suporte') avisoPush = null;
  else avisoPush = { texto: 'Receber lembretes de compromissos, aniversários e cultos neste aparelho?', botao: 'Ativar', onFechar: fechar, onBotao: async () => {
    const r = await ativarPush(sb);
    avisoPush = r.ok ? { texto: 'Pronto! Este aparelho vai receber os lembretes.', botao: 'Testar', onBotao: testar, onFechar: () => { avisoPush = null; draw(); } } : { texto: r.msg, onFechar: fechar };
    draw();
  } };
}

async function entrarNoApp(session) {
  userId = session.user.id;
  store = createStore(sb, userId, (s) => { const antes = statusSync; statusSync = s; if ((antes === 'erro') !== (s === 'erro')) draw(); });
  window.PStore = store;
  try {
    const n = await store.pull();
    if (n === 0 && !store.getItem('pastorall-limpo')) seedVazio();
  } catch (e) {
    const { data: ok } = await sb.rpc('pastorall_is_owner');
    if (ok === false) { await sb.auth.signOut(); return mostrarLogin('Este login não tem acesso ao Pastorall.'); }
    statusSync = 'erro';
  }
  await montarAviso();
  sincronizarPush(sb);
  draw();
}

function mostrarLogin(erro) {
  render(h(Login, { erro, carregando: false, onEntrar: async (email, senha) => {
    render(h(Login, { carregando: true }), root);
    const { data, error } = await sb.auth.signInWithPassword({ email, password: senha });
    if (error) return mostrarLogin(/invalid/i.test(error.message) ? 'E-mail ou senha incorretos.' : 'Não foi possível entrar. Verifique a internet e tente de novo.');
    const { data: ok } = await sb.rpc('pastorall_is_owner');
    if (!ok) { await sb.auth.signOut(); return mostrarLogin('Este login não tem acesso ao Pastorall.'); }
    entrarNoApp(data.session);
  } }), root);
}

// menu no celular, sair
document.addEventListener('click', async (e) => {
  const t = e.target.closest && e.target.closest('[data-pa-menu],[data-pa-sair],[data-pa-lembretes],.pa-veu');
  if (!t) return;
  if (t.hasAttribute('data-pa-menu') || t.classList.contains('pa-veu')) { document.body.classList.toggle('pa-menu-aberto'); return; }
  if (t.hasAttribute('data-pa-lembretes')) { document.body.classList.remove('pa-menu-aberto'); window.scrollTo(0, 0); const st = await pushState(); if (st === 'instalar-iphone') { avisoPush = { texto: 'No iPhone: toque em Compartilhar e depois em “Adicionar à Tela de Início”. Abra o Pastorall por lá e toque em Lembretes de novo.', onFechar: () => { avisoPush = null; draw(); } }; draw(); return; } if (st === 'negado') { avisoPush = { texto: 'As notificações estão bloqueadas para este site. Libere nas configurações do navegador e tente de novo.', onFechar: () => { avisoPush = null; draw(); } }; draw(); return; } return testar(); }
  if (t.hasAttribute('data-pa-sair')) { if (store) await store.flush(); await sb.auth.signOut(); window.PStore = null; document.body.classList.remove('pa-menu-aberto'); mostrarLogin(); }
});

// ao voltar para o app, traz o que foi alterado em outro aparelho
let escondidoEm = 0;
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'hidden') { escondidoEm = Date.now(); return; }
  if (!store || Date.now() - escondidoEm < 20000) return;
  try {
    const antes = JSON.stringify(Object.fromEntries([...Array(store.length).keys()].map((i) => [store.key(i), store.getItem(store.key(i))])));
    await store.pull();
    const depois = JSON.stringify(Object.fromEntries([...Array(store.length).keys()].map((i) => [store.key(i), store.getItem(store.key(i))])));
    if (antes !== depois && !document.querySelector('[role="dialog"]')) { appKey++; draw(); }
  } catch (err) {}
});

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});

sb.auth.getSession().then(({ data }) => { if (data.session) entrarNoApp(data.session); else mostrarLogin(); });
