# CLAUDE.md — Jasper 2.0

This repo holds the instructions, setup guides and code for Jasper 2.0, GEM's automation-doctor. Read README.md first.

## Accounts
- Everything Jasper runs as belongs to the community account (community@geekestate.com): Claude, Zapier, Airtable, Slack posting.
- Repo access: Jesse and Drew.

## Airtable IDs (always use IDs in code, never names)
- Base GEM CRM: `appFmnMtGPBs6uvWv`
- Jasper Events: `tbl3syRF6M8GK7Q5J`
- Jasper Issues: `tbllI3qpCAuQ6FRK1`
- Jasper Runs: `tbls9Pd8AEePMB1Vn`
- Automation "Jasper — log events": `wfldRIi8R3k2G7hY3`
- #operations Slack channel: `C09QMKEUH0B`
- Contacts to Review: `tblzefJOHvjLQDDLU`; automations collect `wflNSjBOJCsL2KsM7`, post `wfljlr9HLCOvmBtoW`, add `wflVfZNmQWjTwUpyF`
- #making-it-rain Slack channel: `C09RM1VBA9W`
- Field names in Jasper Events and Jasper Issues are read by `airtable/log-events.js`. Renaming one breaks logging; change both together.
- `airtable/log-events.js` is the source of truth for the script in `wfldRIi8R3k2G7hY3`. Edit here, then update the automation.

## Rules
- Airtable scripting and API need `{ name: "value" }` for single-select fields, not plain strings.
- Issue Key format: `Source | Automation | Error Type`. Built only in `airtable/log-events.js`.
- No secrets in this repo.
- Jasper only auto-applies safe, reversible fixes (record data). Any automation config or script change goes to the automation's draft and waits for a human to click Update.
- Before Jasper replaces any automation draft: read it with get_automation (includeDeployedVersion), stop if the draft already differs from the live version, and send every node back unchanged except the fix.
- Expired or broken auth is always flagged, never fixed.
- Jasper never repeats a fix listed as failed in Fixes Tried.
- Slack reports go to #operations. #jasper and #opal tags are used only in #operations.
- Keep docs short and plain. Dates as YYYY-MM-DD.
