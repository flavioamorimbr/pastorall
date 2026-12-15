// Agente do Pastorall: planejamento de séries com a IA (Anthropic). Só o dono do Pastorall usa.
import { createClient } from 'npm:@supabase/supabase-js@2';
import { SKILL_PADRAO, REGRAS_PASTORALL } from './skill.ts';

const sb = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, { auth: { persistSession: false } });
const cors = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type' };
const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, 'Content-Type': 'application/json' } });
const MODELOS = ['claude-sonnet-5-5', 'claude-sonnet-4-5'];
const OCASIAO: Record<string, string> = { semana: 'Culto de Oração (quarta-feira)', manha: 'Culto de domingo pela manhã', noite: 'Culto de domingo à noite' };

function extrairJSON(t: string) {
  const s = t.replace(/```(json)?/g, '');
  const i = s.indexOf('{'), j = s.lastIndexOf('}');
  if (i < 0 || j <= i) return null;
  try { return JSON.parse(s.slice(i, j + 1)); } catch { return null; }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  let body: any = {};
  try { body = await req.json(); } catch { body = {}; }

  const jwt = (req.headers.get('Authorization') || '').replace('Bearer ', '');
  const { data: u } = await sb.auth.getUser(jwt);
  const email = (u && u.user && u.user.email || '').toLowerCase();
  if (!email) return json({ erro: 'nao_autorizado' }, 401);
  const { data: dono } = await sb.from('pastorall_owner').select('email').eq('email', email).maybeSingle();
  if (!dono) return json({ erro: 'nao_autorizado' }, 403);

  if (body.acao === 'skill') return json({ skill: SKILL_PADRAO });

  if (body.acao !== 'serie' && body.acao !== 'membros' && body.acao !== 'estudo') return json({ erro: 'acao' }, 400);
  const { data: sec } = await sb.from('pastorall_secrets').select('v').eq('k', 'anthropic_key').maybeSingle();
  const chave = sec && sec.v;
  if (!chave) return json({ erro: 'sem_chave' }, 400);

  if (body.acao === 'estudo') {
    const ref = String(body.ref || '').trim().slice(0, 200);
    if (!ref) return json({ erro: 'sem_texto' }, 400);
    const sys = 'Você ajuda um pastor batista a ESTUDAR um texto bíblico antes de preparar o sermão, usando o método dos 5 Ps de Rick Warren. Isto é material de estudo pessoal do pastor, não um sermão: não escreva sermão, esboço, introdução, ilustrações nem conclusão. Escreva em português do Brasil, linguagem simples e direta, frases curtas, sem jargão acadêmico. Seja fiel ao texto e ao contexto histórico; quando algo for incerto ou debatido, diga isso em poucas palavras. Não invente fatos. Use tópicos curtos iniciados por "• ", um por linha. Seções:\n' +
      'pessoas: quem está no texto; motivações, medos, falhas e virtudes; como se parecem conosco hoje.\n' +
      'lugar: onde estão; cultura, clima e situação social da época; qual ambiente de hoje equivale a esse cenário.\n' +
      'trama: o que acontece; o problema, a tensão ou o ponto de virada; como Deus age na situação. Em textos não narrativos (cartas, salmos, profecia), descreva a situação do autor e dos destinatários e o fluxo do argumento.\n' +
      'ponto: as verdades atemporais do texto sobre o caráter de Deus, a natureza humana e a vida espiritual.\n' +
      'personalize: perguntas de reflexão e possibilidades de aplicação para o pastor considerar (atitude a mudar, pecado a abandonar, promessa a reivindicar, ação prática na semana) e um motivo de oração. Formule como sugestões para ele avaliar, não como conclusões.\n' +
      'Entre 3 e 6 tópicos por seção. Responda SOMENTE JSON válido, sem crases: {"pessoas":"","lugar":"","trama":"","ponto":"","personalize":""}';
    const pedido = ['Texto bíblico: ' + ref, body.titulo ? 'Título provisório da mensagem: ' + String(body.titulo).slice(0, 200) : '', body.tema ? 'Objetivo da mensagem: ' + String(body.tema).slice(0, 600) : ''].filter(Boolean).join('\n');
    for (const modelo of MODELOS) {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify({ model: modelo, max_tokens: 4000, system: sys, messages: [{ role: 'user', content: pedido }] }) });
      const d: any = await r.json().catch(() => ({}));
      if (r.status === 401) return json({ erro: 'chave_invalida' }, 400);
      if (r.status === 429 || r.status === 529) return json({ erro: 'ocupado' }, 503);
      if (r.status === 400 && d && d.error && /credit|billing|balance/i.test(d.error.message || '')) return json({ erro: 'sem_credito' }, 400);
      if (r.status === 404 || (d && d.error && d.error.type === 'not_found_error')) continue;
      if (!r.ok) return json({ erro: 'falha' }, 502);
      const texto = (d.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('\n');
      const o = extrairJSON(texto);
      if (!o || typeof o.pessoas !== 'string') return json({ erro: 'formato' }, 502);
      const limpo: Record<string, string> = {};
      for (const k of ['pessoas', 'lugar', 'trama', 'ponto', 'personalize']) limpo[k] = String(o[k] || '').trim();
      return json({ estudo: limpo, modelo });
    }
    return json({ erro: 'falha' }, 502);
  }

  if (body.acao === 'membros') {
    const txt = String(body.texto || '').slice(0, 30000);
    const ano = new Date().getFullYear();
    const sys = 'Você organiza listas de membros de igreja coladas de planilhas, WhatsApp ou documentos. Extraia uma pessoa por item. Não invente dados: deixe vazio o que não estiver no texto. Nome completo com iniciais maiúsculas (de, da, do, dos em minúsculas). Telefone no formato (DD) 9XXXX-XXXX; sem DDD, deixe como está. Datas em AAAA-MM-DD; aniversário sem ano vira 0000-MM-DD; anos com dois dígitos: até ' + (ano % 100) + ' é 20xx, acima é 19xx. Ignore cabeçalhos, títulos, totais e linhas sem nome de pessoa. Responda SOMENTE JSON válido, sem crases: {"membros":[{"nome":"","telefone":"","nascimento":"","email":"","endereco":"","admissao":"","batismo":""}]}';
    for (const modelo of ['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-sonnet-4-5']) {
      const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' }, body: JSON.stringify({ model: modelo, max_tokens: 8000, system: sys, messages: [{ role: 'user', content: txt }] }) });
      const d: any = await r.json().catch(() => ({}));
      if (r.status === 401) return json({ erro: 'chave_invalida' }, 400);
      if (r.status === 404 || (d && d.error && d.error.type === 'not_found_error')) continue;
      if (!r.ok) return json({ erro: 'falha' }, 502);
      const texto = (d.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('\n');
      const o = extrairJSON(texto);
      if (!o || !Array.isArray(o.membros)) return json({ erro: 'formato' }, 502);
      return json({ membros: o.membros, modelo });
    }
    return json({ erro: 'falha' }, 502);
  }

  const n = Math.max(1, Math.min(20, +body.n || 8));
  const datas: string[] = Array.isArray(body.datas) ? body.datas.slice(0, n) : [];
  const evitar: string[] = Array.isArray(body.evitar) ? body.evitar.slice(0, 80) : [];
  const skill = (typeof body.skill === 'string' && body.skill.trim().length > 200 ? body.skill : SKILL_PADRAO) + REGRAS_PASTORALL;
  const pedido = [
    'Planeje uma série de mensagens.',
    'Pedido do pastor: ' + (String(body.pedido || '').trim() || 'livre escolha, conforme a finalidade da skill'),
    'Ocasião: ' + (OCASIAO[body.tipo] || OCASIAO.semana),
    'Quantidade de mensagens: ' + n,
    datas.length ? 'Datas previstas: ' + datas.join(', ') + (body.comemorativas ? '. Datas especiais no período: ' + body.comemorativas : '') : '',
    body.igreja ? 'Igreja: ' + body.igreja : '',
    evitar.length ? 'Já pregados (evitar): ' + evitar.join('; ') : 'Já pregados: nenhum registrado.',
  ].filter(Boolean).join('\n');

  let ultimoErro = '';
  for (const modelo of MODELOS) {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': chave, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify({ model: modelo, max_tokens: 4000, system: skill, messages: [{ role: 'user', content: pedido }] }),
    });
    const d: any = await r.json().catch(() => ({}));
    if (r.status === 401) return json({ erro: 'chave_invalida' }, 400);
    if (r.status === 429 || r.status === 529) return json({ erro: 'ocupado' }, 503);
    if (r.status === 400 && d && d.error && /credit|billing|balance/i.test(d.error.message || '')) return json({ erro: 'sem_credito' }, 400);
    if (r.status === 404 || (d && d.error && d.error.type === 'not_found_error')) { ultimoErro = 'modelo'; continue; }
    if (!r.ok) { ultimoErro = String((d && d.error && d.error.message) || r.status).slice(0, 200); break; }
    const texto = (d.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join('\n');
    const serie = extrairJSON(texto);
    if (!serie || !Array.isArray(serie.mensagens) || !serie.mensagens.length) return json({ erro: 'formato', texto: texto.slice(0, 4000) }, 502);
    return json({ serie, modelo });
  }
  return json({ erro: 'falha', detalhe: ultimoErro }, 502);
});
