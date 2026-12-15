// ===== Pastorall · contexto bíblico no Google Drive =====
// Cole este bloco no FIM do script, sem apagar nada acima.
// Depois selecione a função "instalarContextos" no topo e clique em Executar.
// A cada hora, cada Estudo do texto vira um Google Doc em PASTORALL > SERMÕES > CONTEXTO BÍBLICO.

function instalarContextos() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'salvarContextos') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('salvarContextos').timeBased().everyHours(1).create();
  return salvarContextos();
}

function salvarContextos() {
  var r = UrlFetchApp.fetch(ENDERECO, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ chave: CHAVE }), muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('O Pastorall respondeu ' + r.getResponseCode() + ': ' + r.getContentText());
  var dados = (JSON.parse(r.getContentText()).arquivo || {}).dados || {};
  var est = {};
  try { est = JSON.parse(dados['pastorall-estudos'] || '{}') || {}; } catch (e) { est = {}; }
  var props = PropertiesService.getScriptProperties();
  var mapa = JSON.parse(props.getProperty('contextos') || '{}');
  var raiz = DriveApp.getFolderById(SERMOES_ID);
  var it = raiz.getFoldersByName('CONTEXTO BÍBLICO');
  var pasta = it.hasNext() ? it.next() : raiz.createFolder('CONTEXTO BÍBLICO');
  var PASSOS = [['pessoas', '1. Pessoas'], ['lugar', '2. Lugar'], ['trama', '3. Trama'], ['ponto', '4. Ponto'], ['personalize', '5. Personalize']];
  var feitos = 0;
  Object.keys(est).forEach(function (k) {
    var d = est[k] || {};
    var tem = PASSOS.some(function (p) { return String(d[p[0]] || '').trim(); });
    if (!tem || !d.ref) return;
    var marca = String(d.updated || '');
    var reg = mapa[k];
    if (reg && reg.marca === marca && existe(reg.id)) return;
    var nome = ('Contexto do ' + d.ref).replace(/[\\/*?"<>|]/g, ' ').trim();
    var html = '<html><head><meta charset="utf-8"></head><body><h1>' + esc('Contexto do ' + d.ref) + '</h1>';
    PASSOS.forEach(function (p) {
      var t = String(d[p[0]] || '').trim();
      if (!t) return;
      html += '<h2>' + p[1] + '</h2>' + t.split(/\n+/).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('');
    });
    html += '</body></html>';
    var id = reg && existe(reg.id) ? reg.id : null;
    id = enviarDoc(id, nome, pasta.getId(), html);
    mapa[k] = { id: id, marca: marca };
    feitos++;
  });
  props.setProperty('contextos', JSON.stringify(mapa));
  return feitos;
}
