// Airtable automation script: "Contacts — add as lead" (GEM CRM).
// Trigger: a Contacts to Review row matches "Status is Add" (the Add button in #making-it-rain).
// Creates the Members lead the way the old email Zap did, links every earlier Touchpoint
// for that email to the new Member, and marks the contact Added.
// If the email is already a Member, it links to them instead of creating a duplicate.
// Input: contactId. Outputs: memberId, slackText.
// Source of truth: github.com/Jesse-GEM/jasper, contacts/add-as-lead.js

const TOUCHPOINTS = 'tblUQpMzJZZLBlhK1';
const MEMBERS = 'tblfsCfzkvIkzc9gM';
const CONTACTS = 'tblzefJOHvjLQDDLU';

const cfg = input.config();
const contacts = base.getTable(CONTACTS);
const c = await contacts.selectRecordAsync(cfg.contactId);
if (!c) throw new Error(`Contacts to Review row ${cfg.contactId} not found`);

const email = (c.getCellValueAsString('Email') || '').trim().toLowerCase();
if (!email) throw new Error(`Contacts to Review row ${c.id} has no email`);
const first = (c.getCellValueAsString('First Name') || '').trim();
const last = (c.getCellValueAsString('Last Name') || '').trim();
const company = (c.getCellValueAsString('Company') || '').trim();
const direction = (c.getCellValue('Direction') || {}).name;

const membersTable = base.getTable(MEMBERS);
const members = await membersTable.selectRecordsAsync({ fields: ['Customer Email', 'Customer Email 2'] });
const existing = members.records.find(r =>
  [r.getCellValueAsString('Customer Email'), r.getCellValueAsString('Customer Email 2')]
    .some(e => e && e.trim().toLowerCase() === email));

let memberId, created = false;
if (existing) {
  memberId = existing.id;
} else {
  // Same shape as the leads the old email Zap created.
  const fields = {
    'Customer Email': email,
    'Member Status': { name: 'Lead/Prospect' },
    'Sales Stage': { name: 'Working / Contacted' },
    'Contact Source': { name: direction === 'Inbound' ? 'inbound' : 'Outbound' },
    'Added From Contacts Review': true,
  };
  if (first) fields['First Name'] = first;
  if (last) fields['Last Name'] = last;
  if (company) fields['Company Name'] = company;
  memberId = await membersTable.createRecordAsync(fields);
  created = true;
}

// Link every unlinked Touchpoint for this email to the Member.
const tpTable = base.getTable(TOUCHPOINTS);
const tps = await tpTable.selectRecordsAsync({ fields: ['Contact Email', 'Member'] });
const updates = tps.records
  .filter(r => (r.getCellValueAsString('Contact Email') || '').trim().toLowerCase() === email
            && !(r.getCellValue('Member') || []).length)
  .map(r => ({ id: r.id, fields: { 'Member': [{ id: memberId }] } }));
for (let i = 0; i < updates.length; i += 50) await tpTable.updateRecordsAsync(updates.slice(i, i + 50));

await contacts.updateRecordAsync(c.id, { 'Status': { name: 'Added' }, 'Member': [{ id: memberId }] });

const name = [first, last].filter(Boolean).join(' ') || email;
const url = `https://airtable.com/${base.id}/${MEMBERS}/${memberId}`;
output.set('memberId', memberId);
output.set('slackText',
  `${created ? 'Added' : 'Already in Members —'} *${name}*${company ? ` (${company})` : ''}` +
  `${created ? ' as a lead' : ', linked instead'}. ${updates.length} past touchpoint${updates.length === 1 ? '' : 's'} linked. <${url}|Open in Members>`);
