/**
 * Nourhan Matwally | Digital Solutions
 * Request receiver for the website form.
 *
 * Deploy: Deploy > New deployment > select type "Web app",
 * execute as "Me", who has access "Anyone". Copy the /exec URL into
 * content/site.json under "form": { "endpoint": "..." }.
 *
 * Every submission is appended to a Google Sheet (created on the first
 * request) and emailed to NOTIFY.
 */
var SHEET_TITLE = 'Nourhan Digital Solutions - Service requests';
var NOTIFY = 'nourhanmatwally09@gmail.com';

function doGet() {
  return out({ ok: true, service: 'nds-requests', ready: true });
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '';
    var data = {};
    if (raw) { try { data = JSON.parse(raw); } catch (err) { data = {}; } }
    if (!data.name && e && e.parameter) { data = e.parameter; }

    var name = clip(data.name, 120);
    var email = clip(data.email, 160);
    var service = clip(data.service, 160);
    var message = clip(data.message, 4000);
    var lang = clip(data.lang, 4) || 'ar';
    var page = clip(data.page, 300);

    if (!name || !email || !message) { return out({ ok: false, error: 'missing_fields' }); }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) { return out({ ok: false, error: 'bad_email' }); }

    var sheet = getSheet();
    sheet.appendRow([new Date(), name, email, service, message, lang, 'new', page]);

    try {
      MailApp.sendEmail({
        to: NOTIFY,
        subject: 'New service request - ' + (service || 'unspecified') + ' / طلب خدمة جديد',
        replyTo: email,
        body: 'Name / الاسم: ' + name +
              '\nEmail / البريد: ' + email +
              '\nService / الخدمة: ' + service +
              '\n\n' + message +
              '\n\nLanguage: ' + lang +
              '\nPage: ' + page +
              '\nSheet / الجدول: ' + sheet.getParent().getUrl()
      });
    } catch (mailErr) {}

    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: 'server_error' });
  }
}

function getSheet() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) {
    try {
      var found = SpreadsheetApp.openById(id);
      return found.getSheets()[0];
    } catch (err) {}
  }
  var ss = SpreadsheetApp.create(SHEET_TITLE);
  var sh = ss.getSheets()[0];
  sh.appendRow(['Received', 'Name', 'Email', 'Service', 'Description', 'Language', 'Status', 'Page']);
  sh.getRange('A1:H1').setFontWeight('bold');
  sh.setFrozenRows(1);
  sh.setColumnWidth(1, 150);
  sh.setColumnWidth(2, 160);
  sh.setColumnWidth(3, 220);
  sh.setColumnWidth(4, 180);
  sh.setColumnWidth(5, 420);
  props.setProperty('SHEET_ID', ss.getId());
  return sh;
}

function out(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clip(v, n) {
  return String(v === undefined || v === null ? '' : v).trim().slice(0, n);
}
