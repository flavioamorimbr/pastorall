import { h, render } from 'preact';
import { createClient } from '@supabase/supabase-js';
import { Host } from './runtime.js';
import { CSS, STORES } from './pages.js';
import { createStore } from './store.js';
import { pushState, ativarPush, testarPush, sincronizarPush } from './push.js';

const SUPABASE_URL = 'https://sydwzjxbvnqidvdzfuhe.supabase.co';
const SUPABASE_KEY = 'sb_publishable_94sL2HG-gp0PCmRotArJ5w_qNT-YjyE';
const sb = createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, storageKey: 'pastorall-auth' } });
window.PDrive = { enviar: async (body) => { const { data, error } = await sb.functions.invoke('pastorall-drive', { body }); if (error) { let d = null; try { d = await error.context.json(); } catch (e) { d = null; } return d || { erro: 'falha' }; } return data; } };
window.PIA = {
  skill: async () => { const { data } = await sb.functions.invoke('pastorall-ia', { body: { acao: 'skill' } }); return (data && data.skill) || ''; },
  organizarMembros: async (texto) => { const { data, error } = await sb.functions.invoke('pastorall-ia', { body: { acao: 'membros', texto } }); if (error) { let d = null; try { d = await error.context.json(); } catch (e) { d = null; } return d || { erro: 'falha' }; } return data; },
  temChave: async () => { const { data } = await sb.rpc('pastorall_tem_chave_ia'); return !!data; },
  estudarTexto: async (body) => { const { data, error } = await sb.functions.invoke('pastorall-ia', { body: Object.assign({ acao: 'estudo' }, body) }); if (error) { let d = null; try { d = await error.context.json(); } catch (e) { d = null; } return d || { erro: 'falha' }; } return data; },
  sugerirLeituras: async (body) => { const { data, error } = await sb.functions.invoke('pastorall-ia', { body: Object.assign({ acao: 'leituras' }, body) }); if (error) { let d = null; try { d = await error.context.json(); } catch (e) { d = null; } return d || { erro: 'falha' }; } return data; },
  gerarSerie: async (body) => { const { data, error } = await sb.functions.invoke('pastorall-ia', { body: Object.assign({ acao: 'serie' }, body) }); if (error) { let d = null; try { d = await error.context.json(); } catch (e) { d = null; } return d || { erro: 'falha' }; } return data; }
};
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
      h('button', { type: 'button', style: 'justify-self: start; padding: 0; border: 0; background: transparent; color: #5E6A62; font: inherit; font-size: 13px; text-decoration: underline; cursor: pointer', onClick: async (e) => { const form = e.target.closest('form'); const email = String(new FormData(form).get('email') || '').trim(); if (!email) return mostrarLogin('Escreva seu e-mail acima e toque de novo em “Esqueci a senha”.'); await sb.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin + '/' }); mostrarLogin('Se este e-mail tiver acesso, chegará um link para criar uma nova senha.'); } }, 'Esqueci a senha')
    ));
}

function Aviso({ texto, botao, onBotao, onFechar }) {
  return h('div', { class: 'pa-aviso', role: 'status' },
    h('span', { style: 'flex: 1; min-width: 0' }, texto),
    botao ? h('button', { type: 'button', class: 'pa-aviso-btn', onClick: onBotao }, botao) : null,
    h('button', { type: 'button', class: 'pa-aviso-x', 'aria-label': 'Fechar aviso', onClick: onFechar }, '×'));
}

let store = null, userId = null, appKey = 1, avisoPush = null, statusSync = '', conta = null;

const hojeBR = () => { const d = new Date(); return String(d.getDate()).padStart(2, '0') + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + d.getFullYear(); };
const baixarArquivo = (nome, texto) => { const blob = new Blob([texto], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = nome; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); };
const fmtDia = (iso) => iso.slice(8, 10) + '/' + iso.slice(5, 7) + '/' + iso.slice(0, 4);

async function restaurarDados(obj, origem) {
  if (!obj || typeof obj !== 'object' || !Object.keys(obj).some((k) => k.indexOf('pastorall-') === 0)) { conta = Object.assign({}, conta, { msg: 'Este arquivo não é um backup do Pastorall.' }); return draw(); }
  const dados = {}; Object.keys(obj).filter((k) => k.indexOf('pastorall-') === 0).forEach((k) => { dados[k] = obj[k]; });
  conta = Object.assign({}, conta, { msg: 'Restaurando…' }); draw();
  try { await store.replaceAll(dados); conta = null; appKey++; avisoPush = { texto: 'Dados restaurados ' + origem + '.', onFechar: () => { avisoPush = null; draw(); } }; draw(); }
  catch (e) { conta = Object.assign({}, conta, { msg: 'Não consegui restaurar. Verifique a internet e tente de novo.' }); draw(); }
}

async function abrirConta() {
  conta = { copias: null, msg: '', confirmar: null, ia: null };
  draw();
  sb.rpc('pastorall_tem_chave_ia').then(({ data }) => { if (conta) { conta.ia = !!data; draw(); } });
  const { data } = await sb.from('pastorall_backup').select('dia').order('dia', { ascending: false }).limit(10);
  if (conta) { conta.copias = (data || []).map((r) => r.dia); draw(); }
}

function Conta() {
  const c = conta; const fechar = () => { conta = null; draw(); };
  const btn = 'height: 40px; padding: 0 14px; border: 1px solid #D16F39; border-radius: 10px; background: #FFFFFF; color: #D16F39; font: inherit; font-size: 14px; font-weight: 600; cursor: pointer';
  const sec = 'display: grid; gap: 10px; padding-top: 14px; border-top: 1px solid #F0F0F0';
  const pedir = (texto, acao) => { conta = Object.assign({}, conta, { confirmar: { texto, acao } }); draw(); };
  return h('div', { class: 'pa-pop' }, h('div', { role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'conta-t', class: 'pa-pop-box' },
    h('div', { style: 'display: flex; justify-content: space-between; align-items: center' }, h('h2', { id: 'conta-t', style: 'margin: 0; font-size: 20px; font-weight: 700; color: #2D4038' }, 'Conta e dados'), h('button', { type: 'button', 'aria-label': 'Fechar', class: 'pa-x', onClick: fechar }, '×')),
    c.msg ? h('p', { role: 'status', style: 'margin: 0; font-size: 14px; color: #2D4038' }, c.msg) : null,
    c.confirmar ? h('div', { role: 'alertdialog', style: 'display: grid; gap: 10px; padding: 14px; border: 1px solid #D16F39; border-radius: 12px' },
      h('span', { style: 'font-size: 14px' }, c.confirmar.texto),
      h('div', { style: 'display: flex; gap: 8px' }, h('button', { type: 'button', style: btn.replace('background: #FFFFFF; color: #D16F39', 'background: #D16F39; color: #FFFFFF'), onClick: () => { const a = c.confirmar.acao; conta = Object.assign({}, conta, { confirmar: null }); a(); } }, 'Sim, restaurar'), h('button', { type: 'button', style: btn.replace(/#D16F39/g, '#E5E5E5').replace('color: #E5E5E5', 'color: #5E6A62'), onClick: () => { conta = Object.assign({}, conta, { confirmar: null }); draw(); } }, 'Cancelar'))) : null,
    h('div', { style: sec.replace('padding-top: 14px; border-top: 1px solid #F0F0F0', '') },
      h('span', { style: 'font-size: 15px; font-weight: 700' }, 'Backup em arquivo'),
      h('span', { style: 'font-size: 13px; color: #5E6A62' }, 'Guarde uma cópia de tudo no seu computador ou no Drive.'),
      h('div', { style: 'display: flex; flex-wrap: wrap; gap: 8px' },
        h('button', { type: 'button', style: btn, onClick: () => baixarArquivo('Pastorall backup ' + hojeBR() + '.json', JSON.stringify({ app: 'Pastorall', criado: new Date().toISOString(), dados: store.snapshot() })) }, 'Baixar backup'),
        h('label', { style: btn.replace('border: 1px solid #D16F39', 'border: 1px solid #E5E5E5').replace('color: #D16F39', 'color: #5E6A62') + '; display: inline-flex; align-items: center' }, 'Restaurar de um arquivo', h('input', { type: 'file', accept: '.json,application/json', style: 'display: none', onChange: (e) => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { let obj = null; try { obj = JSON.parse(r.result); } catch (err) { obj = null; } const dados = obj && obj.dados ? obj.dados : obj; pedir('Substituir os dados atuais pelos do arquivo “' + f.name + '”? O que foi feito depois dele será perdido.', () => restaurarDados(dados, 'do arquivo')); }; r.readAsText(f); e.target.value = ''; } })))),
    h('div', { style: sec },
      h('span', { style: 'font-size: 15px; font-weight: 700' }, 'Backup no Google Drive'),
      h('span', { style: 'font-size: 13px; color: #5E6A62' }, 'O script na sua conta Google salva uma cópia por dia em PASTORALL > BACKUP. Na instalação, ele pede esta chave.'),
      h('button', { type: 'button', style: btn + '; justify-self: start', onClick: async () => { const { data } = await sb.rpc('pastorall_chave_backup'); if (!data) { conta = Object.assign({}, conta, { msg: 'Não consegui obter a chave agora.' }); return draw(); } try { await navigator.clipboard.writeText(data); conta = Object.assign({}, conta, { msg: 'Chave copiada. Cole no script, na linha CHAVE.' }); } catch (e) { conta = Object.assign({}, conta, { msg: 'Copie a chave: ' + data }); } draw(); } }, 'Copiar chave do backup')),
    h('div', { style: sec },
      h('span', { style: 'font-size: 15px; font-weight: 700' }, 'Cópias automáticas'),
      h('span', { style: 'font-size: 13px; color: #5E6A62' }, 'Todo dia, de madrugada, o Pastorall guarda uma cópia. Ficam as dos últimos 30 dias.'),
      c.copias === null ? h('span', { style: 'font-size: 13px; color: #9AA19D' }, 'Carregando…') : !c.copias.length ? h('span', { style: 'font-size: 13px; color: #9AA19D' }, 'A primeira cópia é feita esta madrugada.') :
        h('div', { style: 'display: grid' }, c.copias.map((dia) => h('div', { style: 'display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-top: 1px solid #F0F0F0' }, h('span', { style: 'font-size: 14px' }, fmtDia(dia)),
          h('button', { type: 'button', style: 'height: 30px; padding: 0 10px; border: 0; background: transparent; color: #D16F39; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer', onClick: () => pedir('Voltar os dados para como estavam em ' + fmtDia(dia) + '? O que foi feito depois será perdido.', async () => { const { data } = await sb.from('pastorall_backup').select('dados').eq('dia', dia).single(); restaurarDados(data && data.dados, 'da cópia de ' + fmtDia(dia)); }) }, 'Restaurar'))))),
    h('form', { style: sec, onSubmit: async (e) => { e.preventDefault(); const f = new FormData(e.target); const k = String(f.get('k') || '').trim(); if (!k) return; const { data, error } = await sb.rpc('pastorall_salvar_chave_ia', { chave: k }); conta = Object.assign({}, conta, { ia: !error && !!data, msg: error ? 'Não consegui salvar a chave. Tente de novo.' : 'Chave salva. O agente já pode gerar séries.' }); e.target.reset(); draw(); } },
      h('span', { style: 'font-size: 15px; font-weight: 700' }, 'Inteligência artificial'),
      h('span', { style: 'font-size: 13px; color: #5E6A62' }, c.ia === null ? 'Verificando…' : c.ia ? 'Chave da API da Anthropic configurada. Ela fica guardada no servidor e não aparece mais aqui.' : 'Cole a chave da API da Anthropic (começa com sk-ant-) para o agente gerar séries dentro do Pastorall.'),
      h('input', { name: 'k', type: 'password', autocomplete: 'off', placeholder: c.ia ? 'Trocar a chave' : 'sk-ant-…', class: 'pa-inp' }),
      h('div', { style: 'display: flex; flex-wrap: wrap; gap: 8px' }, h('button', { type: 'submit', style: btn }, 'Salvar chave'), c.ia ? h('button', { type: 'button', style: btn.replace(/#D16F39/g, '#E5E5E5').replace('color: #E5E5E5', 'color: #5E6A62'), onClick: async () => { await sb.rpc('pastorall_salvar_chave_ia', { chave: '' }); conta = Object.assign({}, conta, { ia: false, msg: 'Chave removida.' }); draw(); } }, 'Remover') : null)),
    h('form', { style: sec, onSubmit: async (e) => { e.preventDefault(); const f = new FormData(e.target); const a = String(f.get('s1') || ''), b = String(f.get('s2') || ''); if (a.length < 8) { conta = Object.assign({}, conta, { msg: 'A nova senha precisa ter pelo menos 8 caracteres.' }); return draw(); } if (a !== b) { conta = Object.assign({}, conta, { msg: 'As duas senhas não são iguais.' }); return draw(); } const { error } = await sb.auth.updateUser({ password: a }); conta = Object.assign({}, conta, { msg: error ? 'Não consegui trocar a senha. Tente de novo.' : 'Senha trocada. Ela vale também para o seu outro app.' }); e.target.reset(); draw(); } },
      h('span', { style: 'font-size: 15px; font-weight: 700' }, 'Trocar senha'),
      h('input', { name: 's1', type: 'password', autocomplete: 'new-password', placeholder: 'Nova senha', class: 'pa-inp' }),
      h('input', { name: 's2', type: 'password', autocomplete: 'new-password', placeholder: 'Repita a nova senha', class: 'pa-inp' }),
      h('button', { type: 'submit', style: btn + '; justify-self: start' }, 'Trocar senha'))
  ));
}

function NovaSenha({ msg }) {
  return h('div', { class: 'pa-login' }, h('form', { class: 'pa-login-card', onSubmit: async (e) => { e.preventDefault(); const f = new FormData(e.target); const a = String(f.get('s1') || ''); if (a.length < 8) return render(h(NovaSenha, { msg: 'Use pelo menos 8 caracteres.' }), root); const { error } = await sb.auth.updateUser({ password: a }); if (error) return render(h(NovaSenha, { msg: 'O link expirou. Peça outro em “Esqueci a senha”.' }), root); const { data } = await sb.auth.getSession(); if (data.session) entrarNoApp(data.session); else mostrarLogin(); } },
    h('span', { class: 'pa-logo' }, h('span', { class: 'pa-logo-dot' }), h('span', null, 'Pastor', h('span', { style: 'color: ' + LARANJA }, 'all'))),
    h('h1', { style: 'margin: 0; font-size: 22px; font-weight: 700; color: ' + VERDE }, 'Nova senha'),
    h('input', { name: 's1', type: 'password', autocomplete: 'new-password', placeholder: 'Nova senha (mín. 8 caracteres)', class: 'pa-inp' }),
    msg ? h('p', { role: 'alert', style: 'margin: 0; font-size: 14px; color: ' + LARANJA }, msg) : null,
    h('button', { type: 'submit', style: 'height: 48px; border: 0; border-radius: 12px; background: ' + LARANJA + '; color: #FFFFFF; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer' }, 'Salvar e entrar')));
}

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
    conta ? h(Conta) : null,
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
  store = createStore(sb, userId, (s) => { const antes = statusSync; statusSync = s; if ((antes === 'erro') !== (s === 'erro')) draw(); }, () => { if (!document.querySelector('[role="dialog"]')) { appKey++; draw(); } });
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
  const t = e.target.closest && e.target.closest('[data-pa-menu],[data-pa-sair],[data-pa-lembretes],[data-pa-conta],.pa-veu');
  if (!t) return;
  if (t.hasAttribute('data-pa-menu') || t.classList.contains('pa-veu')) { document.body.classList.toggle('pa-menu-aberto'); return; }
  if (t.hasAttribute('data-pa-conta')) { document.body.classList.remove('pa-menu-aberto'); return abrirConta(); }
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

let recuperando = /type=recovery/.test(window.location.hash);
sb.auth.onAuthStateChange((ev) => { if (ev === 'PASSWORD_RECOVERY') { recuperando = true; render(h(NovaSenha, {}), root); } });
sb.auth.getSession().then(({ data }) => { if (recuperando) { history.replaceState(null, '', '/'); return render(h(NovaSenha, {}), root); } if (data.session) entrarNoApp(data.session); else mostrarLogin(); });
