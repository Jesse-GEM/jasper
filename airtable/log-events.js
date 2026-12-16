// Airtable automation script: "Jasper — log events" (GEM CRM).
// Runs when a row is created in Jasper Events. Folds the event into Jasper Issues:
// finds the issue by Issue Key, or creates it; counts it; reopens it if it was closed;
// and tells the next step whether #operations should be alerted.
// Input: recordId (the new Jasper Events row).
// Outputs: shouldAlert ("yes"/"no"), issueId, issueKey, severity, errorType, automation, message, link, change, slackText.
// Source of truth: github.com/Jesse-GEM/jasper, airtable/log-events.js

const EVENTS = 'tbl3syRF6M8GK7Q5J';
const ISSUES = 'tbllI3qpCAuQ6FRK1';

const cfg = input.config();
const events = base.getTable(EVENTS);
const issues = base.getTable(ISSUES);

const ev = await events.selectRecordAsync(cfg.recordId);
if (!ev) throw new Error(`Jasper Events row ${cfg.recordId} not found`);

const source = (ev.getCellValue('Source') || {}).name || 'Other';
const automationRaw = (ev.getCellValueAsString('Automation') || '').trim();
const failedStep = (ev.getCellValueAsString('Failed Step') || '').trim();
const message = (ev.getCellValueAsString('Error Message') || '').trim();
const link = ev.getCellValueAsString('Error Link') || null;
const reportedBy = (ev.getCellValueAsString('Reported By') || '').trim();

// --- classify ---------------------------------------------------------------
const m = message.toLowerCase();
const rules = [
  ['Auth expired',   /(401|403|unauthori[sz]ed|forbidden|token (has )?expired|invalid.*(token|credential|api key)|reconnect|re-?auth|authentication|permission denied)/],
  ['Rate limit',     /(429|rate limit|too many requests|throttl)/],
  ['Timeout',        /(timed? ?out|timeout|504|502|503|gateway|econnreset|socket hang up)/],
  ['Turned off',     /(turned off|was paused|has been paused|been disabled|automation (is )?off)/],
  ['Field mismatch', /(invalid.*(field|value|choice|option)|unknown field|cannot accept|invalid_value_for_column|select option|cannot parse|field .* (does not exist|not found))/],
  ['Missing data',   /(required|missing|is empty|no value|cannot be blank|undefined|null)/],
];
let errorType = 'Other';
for (const [name, re] of rules) { if (re.test(m)) { errorType = name; break; } }
if (errorType === 'Other' && /script/i.test(failedStep)) errorType = 'Script error';

// A person's Slack report that names no automation is its own issue.
const personReport = source === 'Slack' && !automationRaw;
if (personReport) errorType = 'Reported by person';
const automation = automationRaw || (personReport ? `Slack report ${ev.id}` : 'Unknown automation');

const severity =
  ['Auth expired', 'Turned off'].includes(errorType) ? 'High' :
  ['Script error', 'Field mismatch', 'Missing data', 'Reported by person'].includes(errorType) ? 'Medium' :
  'Low';

const issueKey = `${source} | ${automation} | ${errorType}`;
const now = new Date().toISOString();

// --- find or create ---------------------------------------------------------
const q = await issues.selectRecordsAsync({ fields: ['Issue Key', 'Status', 'Times Seen', 'Alerted'] });
const existing = q.records.find(r => r.getCellValueAsString('Issue Key') === issueKey);

let issueId, isNew = false, reopened = false, alerted = false;
if (existing) {
  issueId = existing.id;
  const status = (existing.getCellValue('Status') || {}).name || 'Open';
  alerted = !!existing.getCellValue('Alerted');
  reopened = status === 'Resolved' || status === "Won't fix";
  const fields = {
    'Times Seen': (existing.getCellValue('Times Seen') || 0) + 1,
    'Last Seen': now,
    'Latest Error Message': message.slice(0, 5000),
  };
  if (failedStep) fields['Failed Step'] = failedStep;
  if (link) fields['Error Link'] = link;
  if (reopened) { fields['Status'] = { name: 'Open' }; fields['Alerted'] = false; alerted = false; }
  await issues.updateRecordAsync(issueId, fields);
} else {
  isNew = true;
  const fields = {
    'Issue Key': issueKey,
    'Automation': automation,
    'Source': { name: source },
    'Error Type': { name: errorType },
    'Status': { name: 'Open' },
    'Severity': { name: severity },
    'Times Seen': 1,
    'First Seen': now,
    'Last Seen': now,
    'Latest Error Message': message.slice(0, 5000),
  };
  if (failedStep) fields['Failed Step'] = failedStep;
  if (link) fields['Error Link'] = link;
  if (reportedBy) fields['Reported By'] = reportedBy;
  if (source === 'Slack' && link) fields['Slack Thread'] = link;
  issueId = await issues.createRecordAsync(fields);
}

const shouldAlert = isNew || reopened || !alerted;

await events.updateRecordAsync(ev.id, {
  'Issue': [{ id: issueId }],
  'Processed': true,
  'Log Note': isNew ? 'New issue created' : reopened ? 'Closed issue reopened' : 'Added to existing issue',
});

output.set('shouldAlert', shouldAlert ? 'yes' : 'no');
output.set('issueId', issueId);
output.set('issueKey', issueKey);
output.set('severity', severity);
output.set('errorType', errorType);
output.set('automation', automation);
output.set('message', message.slice(0, 500) || '(no message)');
output.set('link', link || '');
const change = isNew ? 'New issue' : reopened ? 'Reopened issue' : 'Issue not yet alerted';
output.set('change', change);

// Slack mrkdwn for the #operations alert.
const issueUrl = `https://airtable.com/${base.id}/${ISSUES}/${issueId}`;
const lines = [
  `*#jasper ${change.toLowerCase()}* (${severity})`,
  `*${automation}* · ${errorType}${failedStep ? ` · step: ${failedStep}` : ''}`,
  '> ' + (message.slice(0, 300) || '(no message)').replace(/\n+/g, ' '),
  [link ? `<${link}|Source>` : null, `<${issueUrl}|Jasper Issues>`].filter(Boolean).join(' · '),
];
if (reportedBy) lines.splice(2, 0, `Reported by ${reportedBy}`);
output.set('slackText', lines.join('\n'));
