const RESULTS_TAB = 'Résultats';
const HEADERS = ['Envoi', 'Date', 'Prénom et nom', 'Total / 33', 'Régions / 13', 'Villes / 11', 'DROM / 5', 'Mers / 4', 'Notification'];
const GAME_URL = 'https://mmaigne.github.io/fulham-bilingual/france.html';

function setupAssessment() {
  const ownerEmail = Session.getEffectiveUser().getEmail();
  if (!ownerEmail.toLowerCase().endsWith('@fulhambilingual.co.uk')) {
    throw new Error('Run this setup from the Fulham Bilingual Google Workspace account.');
  }
  const settings = settings_(false);
  const book = settings.sheetId
    ? SpreadsheetApp.openById(settings.sheetId)
    : SpreadsheetApp.create('Fulham Bilingual · Bilans Explore la France');
  if (!settings.sheetId) {
    PropertiesService.getScriptProperties().setProperty('BILAN_SPREADSHEET_ID', book.getId());
  }
  book.setSpreadsheetTimeZone('Europe/London');
  const sheet = book.getSheetByName(RESULTS_TAB) || book.insertSheet(RESULTS_TAB);
  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange('B:B').setNumberFormat('dd/mm/yyyy hh:mm');
    sheet.getRange('I:I').setNumberFormat('dd/mm/yyyy hh:mm');
    sheet.getRange('C:C').setNumberFormat('@');
  } else {
    checkHeadings_(sheet);
  }
}

function doPost(event) {
  let submitted;
  let english = false;
  try {
    const raw = event && event.parameter && event.parameter.submission;
    if (typeof raw !== 'string' || raw.length > 8192) {
      return receipt_('invalid', english);
    }
    submitted = JSON.parse(raw);
    english = submitted?.language === 'en';
    const settings = settings_();
    if (!acceptedClassCode_(submitted?.code, settings.code)) return receipt_('invalid', english);
    const result = grade_(submitted);
    if (!result) return receipt_('invalid', english);

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) return receipt_('retry', english);
    try {
      const book = SpreadsheetApp.openById(settings.sheetId);
      const sheet = book.getSheetByName(RESULTS_TAB);
      checkHeadings_(sheet);
      const existing = findSubmission_(sheet, result.id);
      let row = existing;
      if (!row) {
        row = sheet.getLastRow() + 1;
        sheet.getRange(row, 1, 1, HEADERS.length).setValues([[
          result.id, new Date(), result.name, result.total,
          result.byTopic.regions, result.byTopic.cities, result.byTopic.drom, result.byTopic.seas, '',
        ]]);
        SpreadsheetApp.flush();
      }
      const notified = notifyRow_(settings, book, sheet, row);
      return receipt_(notified ? 'saved' : 'savedPendingNotification', english);
    } finally {
      lock.releaseLock();
    }
  } catch {
    return receipt_('retry', english);
  }
}

function retryPendingNotifications() {
  const settings = settings_();
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    const book = SpreadsheetApp.openById(settings.sheetId);
    const sheet = book.getSheetByName(RESULTS_TAB);
    checkHeadings_(sheet);
    for (let row = 2; row <= sheet.getLastRow(); row++) {
      if (!notifyRow_(settings, book, sheet, row)) break;
    }
  } finally {
    lock.releaseLock();
  }
}

function settings_(requireSheet = true) {
  const properties = PropertiesService.getScriptProperties();
  const sheetId = properties.getProperty('BILAN_SPREADSHEET_ID') || '';
  const code = properties.getProperty('BILAN_ACCESS_CODE') || '';
  const email = properties.getProperty('BILAN_NOTIFY_EMAIL') || '';
  const invalidSheetId = (requireSheet || sheetId !== '') && !/^[A-Za-z0-9_-]{15,}$/.test(sheetId);
  if (invalidSheetId || !/^[A-Za-z0-9_-]{16,80}$/.test(code) ||
      !/^[^\s@]+@fulhambilingual\.co\.uk$/i.test(email)) {
    throw new Error('Configure the private school spreadsheet, notification address and class code first.');
  }
  return { sheetId, code, email };
}

function acceptedClassCode_(candidate, longCode) {
  if (candidate === longCode) return true;
  if (typeof candidate !== 'string' || !/^[A-HJ-NP-Z2-9]{8}$/i.test(candidate)) return false;
  const properties = PropertiesService.getScriptProperties();
  const [code, expiry] = (properties.getProperty('BILAN_CLASS_SESSION') || '').split('|');
  if (!/^[A-HJ-NP-Z2-9]{8}$/.test(code) || !(Date.parse(expiry) > Date.now())) return false;

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) throw new Error('Class code check busy');
  try {
    const now = Date.now();
    const key = 'BILAN_SHORT_CODE_LIMIT';
    const [previousMinute, previousFailures] = (properties.getProperty(key) || '').split(':').map(Number);
    const minute = Math.floor(now / 60000);
    const failures = previousMinute === minute ? previousFailures : 0;
    if (failures >= 30) throw new Error('Class code check temporarily limited');
    if (candidate.toUpperCase() === code) return true;
    properties.setProperty(key, minute + ':' + (failures + 1));
    return false;
  } finally {
    lock.releaseLock();
  }
}

function grade_(submission) {
  if (submission?.version !== ASSESSMENT_VERSION ||
      typeof submission.id !== 'string' ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(submission.id) ||
      typeof submission.name !== 'string') return null;
  const name = submission.name.trim().normalize('NFC');
  if (!/^\p{L}[\p{L}\p{M} .’'-]{0,79}$/u.test(name)) return null;
  const answers = submission.answers;
  if (!answers || Object.keys(answers).length !== Object.keys(TOPIC_ANSWERS).length) return null;
  const byTopic = {};
  for (const [topic, places] of Object.entries(TOPIC_ANSWERS)) {
    const selected = answers[topic];
    if (!selected || Object.keys(selected).length !== places.length ||
        !places.every(place => Object.prototype.hasOwnProperty.call(selected, place) && places.includes(selected[place]))) return null;
    byTopic[topic] = places.filter(place => selected[place] === place).length;
  }
  return { id: submission.id, name, total: Object.values(byTopic).reduce((sum, value) => sum + value, 0), byTopic };
}

function checkHeadings_(sheet) {
  if (!sheet || !sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0].every((value, i) => value === HEADERS[i])) {
    throw new Error('Set up the results sheet before accepting responses.');
  }
}

function findSubmission_(sheet, id) {
  if (sheet.getLastRow() < 2) return null;
  const cell = sheet.getRange(2, 1, sheet.getLastRow() - 1)
    .createTextFinder(id).matchEntireCell(true).findNext();
  return cell ? cell.getRow() : null;
}

function notifyRow_(settings, book, sheet, row) {
  const cell = sheet.getRange(row, HEADERS.length);
  if (cell.getValue()) return true;
  try {
    if (MailApp.getRemainingDailyQuota() < 1) return false;
    MailApp.sendEmail({
      to: settings.email,
      subject: 'Fulham Bilingual · Nouveau bilan de géographie',
      body: 'Un bilan Explore la France a été enregistré. Consultez le score et le détail par thème dans le tableau privé.\n\n' + book.getUrl(),
    });
    cell.setValue(new Date());
    SpreadsheetApp.flush();
    return true;
  } catch {
    return false;
  }
}

function receipt_(status, english) {
  const messages = {
    saved: ['Bilan envoyé', 'Ton bilan a bien été enregistré.', 'Assessment submitted', 'Your assessment has been recorded.'],
    savedPendingNotification: ['Bilan enregistré', 'Ton enseignant pourra consulter ton bilan.', 'Assessment recorded', 'Your teacher can view your assessment.'],
    invalid: ['Envoi refusé', 'Vérifie que le code ou le lien donné par ton enseignant est encore valable.', 'Submission rejected', 'Check that the code or link from your teacher is still valid.'],
    retry: ['Envoi à réessayer', 'Retourne dans l’onglet du bilan puis réessaie de l’envoyer.', 'Try submitting again', 'Return to the assessment tab and try submitting again.'],
  };
  const message = messages[status];
  const title = message[english ? 2 : 0];
  const description = message[english ? 3 : 1];
  return HtmlService.createHtmlOutput(
    '<!doctype html><html lang="' + (english ? 'en' : 'fr') + '"><head><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + title + '</title><style>body{margin:0;background:#f5f5ff;color:#17234a;font:16px system-ui,sans-serif}' +
    'main{max-width:38rem;margin:3rem auto;padding:1.5rem}a{color:#4338b8}</style></head><body><main><h1>' + title +
    '</h1><p>' + description + '</p><p><a href="' + GAME_URL + '" target="_top">' +
    (english ? 'Back to the game' : 'Retour au jeu') + '</a></p></main></body></html>'
  ).setTitle(title);
}
