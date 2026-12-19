// ===== Pastorall · Drive na hora =====
// Cole este bloco no FIM do script, sem apagar nada acima.
// Depois selecione a função "instalarRapido" no topo e clique em Executar.
// Em seguida, implante o script como "App da Web" (o Pastorall guia o passo a passo).
// O Pastorall chama este script logo depois de salvar um esboço: o Google Doc é atualizado na pasta do ano.
// PDF e Slides só vêm quando você os gera no Pastorall (Baixar PDF, ou PDF/PowerPoint nos Slides).
// Por segurança, a cada 5 minutos ele também confere tudo sozinho.
// Cópias que sobram (sermão mudado de data ou apagado) vão para SERMÕES > Antigos.

function instalarRapido() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('fazerBackup').timeBased().everyDays(1).atHour(4).inTimezone('America/Cuiaba').create();
  ScriptApp.newTrigger('sincronizar').timeBased().everyMinutes(5).create();
  return sincronizar();
}

function sincronizar() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(20000)) return 'Ocupado';
  try {
    var feitos = salvarSermoes();
    var movidos = moverAntigos();
    if (typeof salvarContextos === 'function') salvarContextos();
    return 'Sermões atualizados: ' + feitos + ' · Cópias movidas para Antigos: ' + movidos;
  } finally { lock.releaseLock(); }
}

function doPost(e) {
  var body = {};
  try { body = JSON.parse(e.postData.contents); } catch (x) { body = {}; }
  if (!body.chave || body.chave !== CHAVE) return resposta({ ok: false, erro: 'chave' });
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) return resposta({ ok: false, erro: 'ocupado' });
  try {
    var r = { sermoes: salvarSermoes() };
    if (body.arquivos && body.arquivos.length) r.arquivos = salvarArquivos(body.arquivos);
    r.antigos = moverAntigos();
    return resposta({ ok: true, r: r });
  } catch (err) {
    return resposta({ ok: false, erro: String(err && err.message || err).slice(0, 300) });
  } finally { lock.releaseLock(); }
}

function resposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function salvarArquivos(arqs) {
  var props = PropertiesService.getScriptProperties();
  var mapa = JSON.parse(props.getProperty('arquivos') || '{}');
  var raiz = DriveApp.getFolderById(SERMOES_ID);
  var n = 0;
  arqs.forEach(function (a) {
    if (!a || !a.key || !a.b64 || !a.nome) return;
    var k = a.key + '|' + a.tipo;
    var reg = mapa[k];
    var id = reg && existe(reg.id) ? reg.id : null;
    var ano = String(a.iso || '').slice(0, 4) || String(new Date().getFullYear());
    var pasta = anoPasta(raiz, ano);
    var slides = a.tipo === 'slides';
    var mime = slides ? 'application/vnd.openxmlformats-officedocument.presentationml.presentation' : 'application/pdf';
    var bytes = Utilities.base64Decode(a.b64);
    var novoMeta = { name: a.nome, parents: [pasta.getId()] };
    if (slides) novoMeta.mimeType = 'application/vnd.google-apps.presentation';
    try {
      id = enviarBin(id, id ? { name: a.nome } : novoMeta, mime, bytes);
    } catch (err) {
      if (!id) throw err;
      try { DriveApp.getFileById(id).setTrashed(true); } catch (x) {}
      id = enviarBin(null, novoMeta, mime, bytes);
    }
    mapa[k] = { id: id };
    n++;
  });
  props.setProperty('arquivos', JSON.stringify(mapa));
  return n;
}

function enviarBin(id, meta, mime, bytes) {
  var b = 'pastorall' + Date.now();
  var ini = Utilities.newBlob('--' + b + '\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n' + JSON.stringify(meta) + '\r\n--' + b + '\r\nContent-Type: ' + mime + '\r\n\r\n').getBytes();
  var fim = Utilities.newBlob('\r\n--' + b + '--').getBytes();
  var url = 'https://www.googleapis.com/upload/drive/v3/files' + (id ? '/' + id : '') + '?uploadType=multipart&fields=id';
  var r = UrlFetchApp.fetch(url, { method: id ? 'patch' : 'post', contentType: 'multipart/related; boundary=' + b, payload: ini.concat(bytes).concat(fim), headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
  if (r.getResponseCode() >= 300) throw new Error('O Google Drive respondeu ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 200));
  return JSON.parse(r.getContentText()).id;
}

function moverAntigos() {
  var r = UrlFetchApp.fetch(ENDERECO, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ chave: CHAVE }), muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) return 0;
  var dados = (JSON.parse(r.getContentText()).arquivo || {}).dados || {};
  var esb = {};
  try { esb = JSON.parse(dados['pastorall-esbocos'] || '{}') || {}; } catch (e) { return 0; }
  if (!Object.keys(esb).length) return 0;
  var props = PropertiesService.getScriptProperties();
  var raiz = DriveApp.getFolderById(SERMOES_ID);
  var antigos = null;
  var movidos = 0;
  ['sermoes', 'arquivos'].forEach(function (nomeMapa) {
    var mapa = JSON.parse(props.getProperty(nomeMapa) || '{}');
    Object.keys(mapa).forEach(function (k) {
      var chaveEsb = nomeMapa === 'arquivos' ? k.slice(0, k.lastIndexOf('|')) : k;
      if (esb[chaveEsb]) return;
      var reg = mapa[k];
      if (reg && existe(reg.id)) {
        if (!antigos) { var it = raiz.getFoldersByName('Antigos'); antigos = it.hasNext() ? it.next() : raiz.createFolder('Antigos'); }
        DriveApp.getFileById(reg.id).moveTo(antigos);
        movidos++;
      }
      delete mapa[k];
    });
    props.setProperty(nomeMapa, JSON.stringify(mapa));
  });
  return movidos;
}
