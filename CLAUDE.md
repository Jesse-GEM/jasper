# CLAUDE.md — Jasper 2.0

This repo holds the instructions, setup guides and code for Jasper 2.0, GEM's automation-doctor. Read README.md first.

## Accounts
- Everything Jasper 2.0 runs as belongs to the community account (community@geekestate.com): Claude, Zapier, Slack posting.
- The GEM Ops Airtable base lives in the GEM North America workspace, under community@ (GEM's only Airtable login).
- Repo access: Jesse and Drew.

## Airtable IDs (always use IDs in code, never names)
- Base GEM Ops: `appp3pbTLHBE8OWEB`
- Jasper Issues: `tblYZY7U48pa5Zllf`
- Jasper Runs: `tblF6ogFZF2bdw09w`
- Field names are part of the contract with the Zap. Renaming a field breaks the Zap; change both together.

## Rules
- Airtable scripting and API need `{ name: "value" }` for single-select fields, not plain strings.
- The Issue Key format is `Platform | Automation | Error Type`. `zapier/classify-error.js` builds it; keep `jasper/SKILL.md` in step with any change.
- No secrets in this repo. API keys live in Zapier, Claude connectors, or GitHub Actions secrets.
- Jasper only auto-applies safe, reversible fixes. Expired or broken auth is always flagged, never auto-fixed.
- Jasper never repeats a fix already listed as failed in Fixes Tried.
- Slack reports go to #operations. #jasper and #opal tags are used only in #operations.
- Keep docs short and plain. Dates as YYYY-MM-DD.
