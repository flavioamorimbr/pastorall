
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

export async function ativarPush(sb) {
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') return { ok: false, msg: 'As notificações foram bloqueadas. Libere nas configurações do navegador para este site.' };
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) { const { data } = await sb.functions.invoke('pastorall-lembretes', { body: { acao: 'chave' } }); if (!data || !data.chave) return { ok: false, msg: 'Não consegui falar com o servidor de lembretes. Tente de novo.' }; sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(data.chave) }); }
    const j = sub.toJSON();
    const { error } = await sb.from('pastorall_push').upsert({ endpoint: j.endpoint, subscription: j, device: nomeAparelho() }, { onConflict: 'endpoint' });
    if (error) return { ok: false, msg: 'Não consegui registrar este aparelho. Tente de novo.' };
    return { ok: true };
  } catch (e) {
    return { ok: false, msg: 'Não consegui ativar as notificações neste aparelho.' };
  }
}

export async function testarPush(sb) {
  try { await sb.functions.invoke('pastorall-lembretes', { body: { acao: 'teste' } }); } catch (e) {}
}
