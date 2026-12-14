
const b64ToBytes = (b64) => { const pad = '='.repeat((4 - (b64.length % 4)) % 4); const s = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...s].map((c) => c.charCodeAt(0))); };
const ios = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const instalado = () => window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

export async function pushState() {
  if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) return ios() && !instalado() ? 'instalar-iphone' : 'sem-suporte';
  if (Notification.permission === 'denied') return 'negado';
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (sub && Notification.permission === 'granted') return 'ativo';
  } catch (e) {}
  return 'pode-ativar';
}

const nomeAparelho = () => { const u = navigator.userAgent; return /iphone/i.test(u) ? 'iPhone' : /ipad/i.test(u) ? 'iPad' : /android/i.test(u) ? 'Android' : /mac/i.test(u) ? 'Mac' : /windows/i.test(u) ? 'Windows' : 'Navegador'; };

export async function ativarPush(sb, renovar) {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return { ok: false, msg: 'As notificações foram bloqueadas. Libere nas configurações do navegador para este site.' };
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (sub && renovar) { try { await sb.from('pastorall_push').delete().eq('endpoint', sub.endpoint); await sub.unsubscribe(); } catch (e) {} sub = null; }
    if (!sub) { const { data } = await sb.functions.invoke('pastorall-lembretes', { body: { acao: 'chave' } }); if (!data || !data.chave) return { ok: false, msg: 'Não consegui falar com o servidor de lembretes. Tente de novo.' }; sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(data.chave) }); }
    const j = sub.toJSON();
    const { error } = await sb.from('pastorall_push').upsert({ endpoint: j.endpoint, subscription: j, device: nomeAparelho() }, { onConflict: 'endpoint' });
    if (error) return { ok: false, msg: 'Não consegui registrar este aparelho. Tente de novo.' };
    return { ok: true };
  } catch (e) {
    return { ok: false, msg: 'Não consegui ativar as notificações neste aparelho.' };
  }
}

export async function sincronizarPush(sb) {
  try {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || Notification.permission !== 'granted') return;
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return ativarPush(sb);
    const j = sub.toJSON();
    await sb.from('pastorall_push').upsert({ endpoint: j.endpoint, subscription: j, device: nomeAparelho() }, { onConflict: 'endpoint' });
  } catch (e) {}
}

export async function testarPush(sb) {
  let r = await ativarPush(sb, false);
  if (!r.ok) return r;
  const enviarTeste = async () => { const reg = await navigator.serviceWorker.ready; const sub = await reg.pushManager.getSubscription(); const { data, error } = await sb.functions.invoke('pastorall-lembretes', { body: { acao: 'teste', endpoint: sub ? sub.endpoint : undefined } }); return { data, error }; };
  try {
    let chegou = false; const ouvir = (ev) => { if (ev.data && ev.data.tipo === 'pastorall-push-chegou') chegou = true; };
    navigator.serviceWorker.addEventListener('message', ouvir);
    try { navigator.serviceWorker.startMessages(); } catch (e) {}
    let { data, error } = await enviarTeste();
    const expirou = (d) => d && !(d.enviados > 0) && (d.erros || []).some((x) => /^(404|410)/.test(String(x)));
    if (!error && expirou(data)) {
      r = await ativarPush(sb, true);
      if (!r.ok) { navigator.serviceWorker.removeEventListener('message', ouvir); return r; }
      await new Promise((ok) => setTimeout(ok, 2500));
      ({ data, error } = await enviarTeste());
    }
    if (error) { navigator.serviceWorker.removeEventListener('message', ouvir); return { ok: false, msg: 'O servidor de lembretes não respondeu. Tente de novo em instantes.' }; }
    if (data && data.enviados > 0) {
      for (let i = 0; i < 20 && !chegou; i++) await new Promise((ok) => setTimeout(ok, 500));
      navigator.serviceWorker.removeEventListener('message', ouvir);
      if (chegou) return { ok: true, msg: 'Pronto: este aparelho recebeu o lembrete de teste. Se a notificação não apareceu na tela, ' + dicaSistema() };
      return { ok: true, msg: 'Teste enviado para este aparelho. Se a notificação não apareceu em alguns segundos, ' + dicaSistema() };
    }
    navigator.serviceWorker.removeEventListener('message', ouvir);
    if (expirou(data)) return { ok: false, msg: 'Este navegador não está aceitando notificações de sites. ' + dicaRecusa() };
    return { ok: false, msg: 'Não consegui entregar o teste neste aparelho' + (data && data.erros && data.erros[0] ? ' (' + String(data.erros[0]).slice(0, 60) + ')' : '') + '.' };
  } catch (e) { return { ok: false, msg: 'Não consegui testar agora.' }; }
}

function dicaRecusa() {
  const u = navigator.userAgent;
  if (navigator.brave || /Brave/.test(u)) return 'No Brave, abra brave://settings/privacy, ative "Usar os serviços do Google para mensagens push", reinicie o navegador e toque de novo.';
  if (/OPR\//.test(u)) return 'No Opera, as notificações de sites costumam falhar. Use o Chrome ou o Edge neste computador.';
  return 'Feche o navegador por completo, abra de novo e toque em Lembretes neste aparelho. Se continuar, use o Chrome ou o Edge.';
}

function dicaSistema() {
  const u = navigator.userAgent;
  if (/iPhone|iPad/.test(u)) return 'abra Ajustes › Notificações › Pastorall, ative "Permitir notificações" e desligue o Foco.';
  if (/Android/.test(u)) return 'abra Configurações › Apps › Chrome › Notificações, ative as notificações de pastorall.vercel.app e desligue o "Não perturbe".';
  if (/Windows/.test(u)) return 'abra Configurações do Windows › Sistema › Notificações, ative o Chrome (ou o Edge) e desligue o "Não incomodar". No Chrome, confira também em Configurações › Privacidade › Configurações do site › Notificações se pastorall.vercel.app está em Permitido.';
  if (/Mac/.test(u)) return 'abra Ajustes do Sistema › Notificações, ative o navegador e desligue o Foco.';
  return 'confira as notificações do sistema para o navegador e desligue o modo "Não perturbe".';
}
