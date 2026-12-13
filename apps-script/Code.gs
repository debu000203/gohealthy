/**
 * GO HEALTHY order list.
 * Paste this into the Google Sheet's Extensions > Apps Script, then Deploy > New deployment > Web app
 * (Execute as: Me, Who has access: Anyone). Put the web app URL in config.js as orderEndpoint.
 *
 * Every order becomes one row in the "Orders" tab, and an email goes to NOTIFY_EMAIL.
 * The Gmail app on the shop's phone then shows a notification for each new order.
 */
const NOTIFY_EMAIL = '';        // e.g. the shop's Gmail address. Empty = no email.
const SHEET_NAME = 'Orders';

const HEADERS = ['Received', 'Order no', 'Status', 'Name', 'Phone', 'Area', 'Address', 'Deliver at',
  'Order', 'Package start / details', 'Discount code', 'Discount', 'Delivery', 'Total',
  'Payment', 'Pay now', 'Transaction ID', 'Note', 'Language'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const o = JSON.parse(e.postData.contents);
    const sheet = getSheet_();
    const lines = (o.lines || []);
    const order = lines.map(l => `${l.qty} x ${l.name}${l.price != null ? ' (' + l.price * l.qty + ')' : ' (price to confirm)'}`).join('\n');
    const pkgInfo = lines.filter(l => l.kind === 'package').map(l => {
      const c = l.custom ? ` | goal: ${l.custom.goal || '-'}, calories: ${l.custom.kcal || '-'}, cannot eat: ${l.custom.allergy || '-'}` : '';
      return `${l.name}: starts ${l.start}${c}`;
    }).join('\n');
    sheet.appendRow([new Date(), o.id, 'New', o.name, "'" + o.phone, o.area, o.address, o.deliver,
      order, pkgInfo, o.code, o.discount, o.fee, o.total + (o.unpriced ? ' + custom' : ''),
      o.payment, o.advance, o.txn, o.notes, o.lang]);

    if (NOTIFY_EMAIL) {
      const body = [`Order ${o.id}`, `${o.name}, ${o.phone}`, `${o.area}: ${o.address}`, o.deliver ? `Deliver: ${o.deliver}` : '',
        '', order, pkgInfo, '', `Total: ${o.total}${o.unpriced ? ' + custom package' : ''}`, `Payment: ${o.payment}`,
        o.advance ? `Pay now: ${o.advance}, transaction ID: ${o.txn || 'not paid yet'}` : '', o.notes ? `Note: ${o.notes}` : '']
        .filter(x => x !== '').join('\n');
      MailApp.sendEmail(NOTIFY_EMAIL, `New order ${o.id} - ${o.area} - Tk ${o.total}`, body);
    }
    return json_({ ok: true, id: o.id });
  } catch (err) {
    return json_({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) sh = ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) {
    sh.appendRow(HEADERS);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
