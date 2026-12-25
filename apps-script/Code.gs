// Связь таблицы с приложухой. Вставить в таблице: Расширения → Apps Script.
// 1) Впиши свой пароль вместо ПРИДУМАЙ (не короче 8 знаков). Никуда больше его не выкладывай.
const PASS = 'ПРИДУМАЙ';
const TABS = ['wallets','cats','records','payments','alloc','projects','lines','set'];

function doPost(e) {
  const req = JSON.parse(e.postData.contents);
  if (PASS === 'ПРИДУМАЙ' || PASS.length < 8) return out({error: 'В скрипте не задан пароль (минимум 8 знаков)'});
  if (req.pass !== PASS) return out({error: 'Неверный пароль'});
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    (req.ops || []).forEach(op => apply(ss, op));
    SpreadsheetApp.flush();
    const data = {};
    TABS.forEach(t => data[t] = read(ss.getSheetByName(t)));
    return out({data: data});
  } finally {
    lock.releaseLock();
  }
}

function apply(ss, op) {
  if (TABS.indexOf(op.tab) < 0) return;
  const sh = ss.getSheetByName(op.tab);
  const values = sh.getDataRange().getValues();
  const head = values[0];
  const id = op.t === 'del' ? op.id : op.row.id;
  let n = 0;
  for (let i = 1; i < values.length; i++) if (String(values[i][0]) === String(id)) { n = i + 1; break; }
  if (op.t === 'del') { if (n) sh.deleteRow(n); return; }
  const row = head.map(h => op.row[h] === undefined ? '' : String(op.row[h]));
  sh.getRange(n || sh.getLastRow() + 1, 1, 1, head.length).setNumberFormat('@').setValues([row]);
}

function read(sh) {
  const values = sh.getDataRange().getValues();
  const head = values.shift();
  const tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
  return values.filter(r => r[0] !== '').map(r => {
    const o = {};
    head.forEach((h, i) => {
      o[h] = r[i] instanceof Date ? Utilities.formatDate(r[i], tz, h === 'month' ? 'yyyy-MM' : 'yyyy-MM-dd') : String(r[i]);
    });
    return o;
  });
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
