// ===== Pastorall · cópia no Drive a cada 5 minutos =====
// Cole este bloco no FIM do script, sem apagar nada acima.
// Depois selecione a função "instalarRapido" no topo e clique em Executar.
// A cada 5 minutos: atualiza os sermões, guarda em SERMÕES > Antigos as cópias que sobraram
// (sermão mudado de data ou apagado no Pastorall) e atualiza o contexto bíblico, se instalado.

function instalarRapido() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('fazerBackup').timeBased().everyDays(1).atHour(4).inTimezone('America/Cuiaba').create();
  ScriptApp.newTrigger('sincronizar').timeBased().everyMinutes(5).create();
  return sincronizar();
}

function sincronizar() {
  var feitos = salvarSermoes();
  var movidos = moverAntigos();
  if (typeof salvarContextos === 'function') salvarContextos();
  return 'Sermões atualizados: ' + feitos + ' · Cópias movidas para Antigos: ' + movidos;
}

function moverAntigos() {
  var r = UrlFetchApp.fetch(ENDERECO, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ chave: CHAVE }), muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return 0;
  var dados = (JSON.parse(r.getContentText()).arquivo || {}).dados || {};
  var esb = {};
  try { esb = JSON.parse(dados['pastorall-esbocos'] || '{}') || {}; } catch (e) { return 0; }
  if (!Object.keys(esb).length) return 0;
  var props = PropertiesService.getScriptProperties();
  var mapa = JSON.parse(props.getProperty('sermoes') || '{}');
  var raiz = DriveApp.getFolderById(SERMOES_ID);
  var it = raiz.getFoldersByName('Antigos');
  var antigos = null;
  var movidos = 0;
  Object.keys(mapa).forEach(function (k) {
    if (esb[k]) return;
    var reg = mapa[k];
    if (reg && existe(reg.id)) {
      if (!antigos) antigos = it.hasNext() ? it.next() : raiz.createFolder('Antigos');
      DriveApp.getFileById(reg.id).moveTo(antigos);
      movidos++;
    }
    delete mapa[k];
  });
  props.setProperty('sermoes', JSON.stringify(mapa));
  return movidos;
}
