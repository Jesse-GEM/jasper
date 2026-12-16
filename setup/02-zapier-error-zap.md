# 2. Zapier — the error Zap (community@ account)

Build this in **community@'s Zapier**. It has to live in the same account as the Zaps it watches. Time: about 30 minutes.

Before you start: community@ has accepted the GEM Ops invite (setup/01-airtable.md), and Zapier is connected to Airtable and Slack as community@.

Zapier's app and field names below are as of December 2026; if a label differs slightly in the editor, pick the closest match.

## Zap: "Jasper — log automation errors"

### Step 1 · Trigger — Zapier Manager → New Zap Error
- Scope: all Zaps in the account.
- Test it. If there's no sample, turn on any Zap you know fails, or skip the test and fill fields by hand.

### Step 2 · Code by Zapier → Run JavaScript
- Input Data:
  - `zapName` → Zap Title (from step 1)
  - `errorMessage` → Error Message (from step 1)
  - `platform` → type `Zapier`
- Code: paste [`zapier/classify-error.js`](../zapier/classify-error.js).

### Step 3 · Airtable → Find Record (with create)
- Base: GEM Ops. Table: Jasper Issues.
- Search by field: **Issue Key**. Search value: `issueKey` (step 2).
- Tick **Create Airtable record if it doesn't exist yet**, and fill:
  - Issue Key → `issueKey`
  - Automation → `automation`
  - Platform → `platform`
  - Error Type → `errorType`
  - Severity → `severity`
  - Status → `Open`
  - First Seen → `nowIso`

### Step 4 · Code by Zapier → Run JavaScript
- Input Data:
  - `timesSeen` → Times Seen (step 3)
  - `status` → Status (step 3)
  - `wasFound` → Zap Search Was Found Status (step 3)
  - `alerted` → Alerted (step 3)
- Code: paste [`zapier/count-and-reopen.js`](../zapier/count-and-reopen.js).

### Step 5 · Airtable → Update Record
- Record ID: the ID from step 3.
- Times Seen → `newCount` (step 4)
- Last Seen → `nowIso` (step 2)
- Status → `newStatus` (step 4)
- Latest Error Message → `message` (step 2)
- Error Link → the Zap / task link from step 1

### Step 6 · Filter by Zapier
- Only continue if `shouldAlert` (step 4) **(Text) Exactly matches** `true`.

### Step 7 · Slack → Send Channel Message
- Channel: #operations
- Message:
  ```
  #jasper new automation issue — {{severity}}
  {{automation}} · {{errorType}}
  {{message}}
  Airtable: <link to the GEM Ops Jasper Issues record>
  ```
- Send as: community@'s bot name (e.g. "Jasper").

### Step 8 · Airtable → Update Record
- Record ID: the ID from step 3.
- Alerted → `true`.

Turn the Zap on.

## Second trigger: Zaps that get turned off (recommended)
Zapier switches off Zaps that error repeatedly. Duplicate the Zap above and change step 1 to **Zapier Manager → Zap Turned Off** (or the closest trigger the editor offers). In step 2, map `errorMessage` to a fixed text `Zap turned off` so it classifies correctly.

## Airtable automation failures (phase 2, optional)
Airtable emails the automation's owner when an automation fails. To log these too:
1. In the owner's Gmail, add a filter for Airtable automation-failure emails that forwards them to community@.
2. Build a third copy of the Zap with trigger **Gmail → New Email Matching Search** in community@'s inbox.
3. In step 2 map `zapName` to the automation name from the email subject, `errorMessage` to the email body, and type `Airtable` for `platform`.

Do this after the parallel run, once the Zapier side is proven.

## Test
1. Make a throwaway Zap that will fail (for example, an Airtable "Create Record" into a field that doesn't exist). Run it once.
2. Check: one new row in Jasper Issues, Times Seen = 1, one Slack alert.
3. Run it again. Check: Times Seen = 2, **no** second Slack alert.
4. Set the row to Resolved and run it again. Check: Status back to Open, Slack alert fires.
5. Delete the throwaway Zap and its Jasper Issues row.
