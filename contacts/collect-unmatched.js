// Airtable automation script: "Contacts — collect unmatched" (GEM CRM).
// Trigger: a Touchpoint matches "Member is empty AND Contact Email is not empty".
// If the email already belongs to a Member, links the Touchpoint to them and stops.
// Otherwise adds the email to Contacts to Review (or counts it again if it's already there).
// Input: touchpointId. Outputs: result ("linked", "skipped", "added", "counted").
// Source of truth: github.com/Jesse-GEM/jasper, contacts/collect-unmatched.js

const TOUCHPOINTS = 'tblUQpMzJZZLBlhK1';
const MEMBERS = 'tblfsCfzkvIkzc9gM';
const CONTACTS = 'tblzefJOHvjLQDDLU';

const cfg = input.config();
const tpTable = base.getTable(TOUCHPOINTS);
const tp = await tpTable.selectRecordAsync(cfg.touchpointId);
if (!tp) throw new Error(`Touchpoint ${cfg.touchpointId} not found`);

const email = (tp.getCellValueAsString('Contact Email') || '').trim().toLowerCase();
if (!email || email.endsWith('@geekestate.com') || (tp.getCellValue('Member') || []).length) {
  output.set('result', 'skipped');
} else {
  // 1. Already a Member? Link and stop.
  const members = await base.getTable(MEMBERS).selectRecordsAsync({
    fields: ['Customer Email', 'Customer Email 2', 'Duplicate', 'Duplicate Of'],
  });
  const match = members.records.find(r =>
    [r.getCellValueAsString('Customer Email'), r.getCellValueAsString('Customer Email 2')]
      .some(e => e && e.trim().toLowerCase() === email));
  if (match) {
    let memberId = match.id;
    const dupOf = (match.getCellValueAsString('Duplicate Of') || '').match(/rec[A-Za-z0-9]{14}/);
    if (match.getCellValue('Duplicate') && dupOf) memberId = dupOf[0];
    await tpTable.updateRecordAsync(tp.id, { 'Member': [{ id: memberId }] });
    output.set('result', 'linked');
  } else {
    // 2. Add to, or count in, Contacts to Review.
    const contacts = base.getTable(CONTACTS);
    const when = tp.getCellValue('Date') || new Date().toISOString();
    const owner = (tp.getCellValue('GEM Owner') || {}).name;
    const direction = (tp.getCellValue('Direction') || {}).name;
    const q = await contacts.selectRecordsAsync({
      fields: ['Email', 'Status', 'Touch Count', 'Inboxes', 'Touchpoints', 'First Seen', 'Last Seen', 'Snooze Until'],
    });
    const existing = q.records.find(r => (r.getCellValueAsString('Email') || '').toLowerCase() === email);
    if (existing) {
      const inboxes = (existing.getCellValue('Inboxes') || []).map(o => ({ name: o.name }));
      if (owner && !inboxes.some(o => o.name === owner)) inboxes.push({ name: owner });
      const links = (existing.getCellValue('Touchpoints') || []).map(l => ({ id: l.id }));
      if (!links.some(l => l.id === tp.id)) links.push({ id: tp.id });
      const fields = {
        'Touch Count': (existing.getCellValue('Touch Count') || 0) + 1,
        'Inboxes': inboxes,
        'Touchpoints': links,
      };
      const last = existing.getCellValue('Last Seen');
      if (!last || when > last) fields['Last Seen'] = when;
      const first = existing.getCellValue('First Seen');
      if (!first || when < first) fields['First Seen'] = when;
      const status = (existing.getCellValue('Status') || {}).name;
      const snooze = existing.getCellValue('Snooze Until');
      if (status === 'Snoozed' && (!snooze || snooze <= new Date().toISOString().slice(0, 10))) {
        fields['Status'] = { name: 'New' };
      }
      await contacts.updateRecordAsync(existing.id, fields);
      output.set('result', 'counted');
    } else {
      const fields = {
        'Email': email,
        'Status': { name: 'New' },
        'Touch Count': 1,
        'First Seen': when,
        'Last Seen': when,
        'Touchpoints': [{ id: tp.id }],
      };
      if (owner) fields['Inboxes'] = [{ name: owner }];
      if (direction) fields['Direction'] = { name: direction };
      await contacts.createRecordAsync(fields);
      output.set('result', 'added');
    }
  }
}
