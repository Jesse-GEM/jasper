# Zapier — two Zaps (community@ account)

Both Zaps only create a row in **GEM CRM → Jasper Events**. All the logic (duplicates, counting, reopening, alerts) lives in the "Jasper — log events" Airtable automation, so these stay tiny. About 15 minutes for both.

Zapier connected as community@ to: Airtable, Slack. App and field labels below are as of December 2026; pick the closest match if one differs slightly.

## Zap 1 — "Jasper: log Zapier errors"

1. **Trigger:** Zapier Manager → **New Zap Error** (all Zaps).
2. **Action:** Airtable → **Create Record**. Base GEM CRM, table Jasper Events:
   | Field | Value |
   | --- | --- |
   | Event | Zap Title |
   | Source | `Zapier` |
   | Automation | Zap Title |
   | Failed Step | step name or app (if the trigger offers it) |
   | Error Message | Error Message |
   | Error Link | the Zap or task link from the trigger |
3. Turn on.

**Zaps that get switched off:** duplicate Zap 1, change the trigger to Zapier Manager → **Zap Turned Off** (or closest), and set Error Message to the fixed text `Zap turned off`. The logger classifies it as High severity.

## Zap 2 — "Jasper: log #operations reports"

Catches people writing "#jasper …" and failure messages that other Zaps or tools post to #operations.

1. **Trigger:** Slack → **New Message Posted to Channel**, channel #operations. Allow bot messages: **Yes** (other Zaps' failure posts are bot messages).
2. **Filter by Zapier** — continue only if **either** group matches:
   - Group A (a person tagging Jasper): Text *contains* `#jasper` **and** Username *does not exactly match* `Jasper` **and** Text *does not start with* `Jasper:`
   - Group B (an automation reporting a failure): Bot message *is* true **and** Username *does not exactly match* `Jasper` **and** Text *contains* `fail` (add a second condition with `error` if your Zaps word it that way)
3. **Action:** Airtable → **Create Record**, table Jasper Events:
   | Field | Value |
   | --- | --- |
   | Event | `Slack: ` + first ~60 characters of Text |
   | Source | `Slack` |
   | Automation | leave blank (Jasper works out what's broken) |
   | Error Message | Text |
   | Reported By | User Name (or bot name) |
   | Error Link | Permalink |
4. Turn on.

Why the filter excludes `Jasper`: the Airtable alert posts as a bot named Jasper, and Jasper's own replies start with `Jasper:`. Without this, Jasper's messages would log themselves.

## Test
1. Make a throwaway Zap that fails (e.g. Airtable Create Record into a field that doesn't exist) and run it.
   - Expect: a Jasper Events row, a new Jasper Issues row, one #operations alert.
2. Run it again. Expect: Times Seen = 2, no second alert.
3. Post in #operations: `#jasper test — please ignore`. Expect: a new issue with Error Type "Reported by person" and one alert.
4. Delete the throwaway Zap, then delete the test rows in Jasper Events and Jasper Issues.
