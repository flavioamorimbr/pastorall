// Pastorall · backup diário no Google Drive
// 1) Cole a chave (Pastorall > Conta e dados > Copiar chave do backup) entre as aspas abaixo.
// 2) Selecione a função "instalar" no topo e clique em Executar. Autorize o acesso ao Drive.
// Pronto: todo dia, por volta das 4h, uma cópia é salva em PASTORALL > BACKUP (ficam as 60 mais recentes).

const CHAVE = 'COLE_A_CHAVE_AQUI';
const PASTA_ID = '1so4yu9rrE4IOmB8NOK2jDdIuDZW61B_B';
const ENDERECO = 'https://sydwzjxbvnqidvdzfuhe.supabase.co/functions/v1/pastorall-backup';

function instalar() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('fazerBackup').timeBased().everyDays(1).atHour(4).inTimezone('America/Cuiaba').create();
  fazerBackup();
}

function fazerBackup() {
  var r = UrlFetchApp.fetch(ENDERECO, { method: 'post', contentType: 'application/json', payload: JSON.stringify({ chave: CHAVE }), muteHttpExceptions: true });
  if (r.getResponseCode() !== 200) throw new Error('O Pastorall respondeu ' + r.getResponseCode() + ': ' + r.getContentText());
  var resp = JSON.parse(r.getContentText());
  var pasta = DriveApp.getFolderById(PASTA_ID);
  var nome = 'Pastorall backup ' + resp.diaBR + '.json';
  var iguais = pasta.getFilesByName(nome);
  while (iguais.hasNext()) iguais.next().setTrashed(true);
  pasta.createFile(nome, JSON.stringify(resp.arquivo), 'application/json');
  var todos = [];
  var it = pasta.getFiles();
  while (it.hasNext()) todos.push(it.next());
  todos.sort(function (a, b) { return b.getDateCreated() - a.getDateCreated(); });
  todos.slice(60).forEach(function (f) { f.setTrashed(true); });
}
