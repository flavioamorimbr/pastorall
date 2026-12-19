
// ===== Pastorall · PDFs na pasta "Msgs em PDF" =====
// Cole este bloco no FIM do script, sem apagar nada acima.
// Ele substitui a função salvarArquivos anterior: todos os PDFs vão para PASTORALL > SERMÕES > Msgs em PDF.
// Os Slides (Google Slides) continuam na pasta do ano.

function pastaPdf() {
  var raiz = DriveApp.getFolderById(SERMOES_ID);
  var it = raiz.getFoldersByName('Msgs em PDF');
  return it.hasNext() ? it.next() : raiz.createFolder('Msgs em PDF');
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
    var slides = a.tipo === 'slides';
    var pasta = slides ? anoPasta(raiz, String(a.iso || '').slice(0, 4) || String(new Date().getFullYear())) : pastaPdf();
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
    var f = DriveApp.getFileById(id);
    var pais = f.getParents();
    if (!pais.hasNext() || pais.next().getId() !== pasta.getId()) f.moveTo(pasta);
    mapa[k] = { id: id };
    n++;
  });
  props.setProperty('arquivos', JSON.stringify(mapa));
  return n;
}
