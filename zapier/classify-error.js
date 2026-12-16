// Code by Zapier (JavaScript) step for the Jasper error Zap.
// Input Data (map these in the Zap editor):
//   zapName      -> Zapier Manager: Zap Title
//   errorMessage -> Zapier Manager: Error Message
//   platform     -> type "Zapier" (or "Airtable" for the email-based Zap)
// Output: issueKey, errorType, severity, automation, platform, message, nowIso

const zapName = (inputData.zapName || 'Unknown automation').trim();
const platform = (inputData.platform || 'Zapier').trim();
const message = (inputData.errorMessage || '').trim();
const m = message.toLowerCase();

// Order matters: first match wins. Names must match the Error Type choices in Airtable.
const rules = [
  ['Auth expired',   /(401|403|unauthori[sz]ed|forbidden|token (has )?expired|invalid.*(token|credential)|reconnect|authentication|re-?auth)/],
  ['Rate limit',     /(429|rate limit|too many requests|throttl)/],
  ['Timeout',        /(timed? ?out|timeout|504|502|503|gateway|econnreset|socket hang up)/],
  ['Zap turned off', /(turned off|was paused|has been paused|disabled)/],
  ['Field mismatch', /(invalid.*(field|value|choice|option)|unknown field|cannot accept|invalid_value_for_column|select option|does not exist)/],
  ['Missing data',   /(required|missing|is empty|no value|cannot be blank|not found|null)/],
];

let errorType = 'Other';
for (const [name, re] of rules) {
  if (re.test(m)) { errorType = name; break; }
}

// Auth and turned-off Zaps stop everything downstream, so they are High.
const severity =
  errorType === 'Auth expired' || errorType === 'Zap turned off' ? 'High' :
  errorType === 'Field mismatch' || errorType === 'Missing data' ? 'Medium' :
  'Low';

const issueKey = `${platform} | ${zapName} | ${errorType}`;

output = {
  issueKey,
  errorType,
  severity,
  automation: zapName,
  platform,
  message: message.slice(0, 2000),
  nowIso: new Date().toISOString(),
};
