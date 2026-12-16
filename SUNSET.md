# Retiring the original Jasper

The original Jasper is a scheduled task in the Claude desktop app on one computer (Jesse's account), set to require that computer. Jasper 2.0 replaces it. Nothing is switched off until Jasper 2.0 has proven itself side by side.

## Phase 0 — Set up (about 1 hour)
- [ ] Build and test the error Zap in community@'s Zapier (setup/02-zapier-error-zap.md)
- [ ] Connect Airtable and Slack, and add the jasper skill, in the community Claude account (setup/03-claude-community-account.md)
- [x] Push this repo to GitHub
- [ ] Create Jasper 2.0's daily scheduled task in the community account
- [ ] Compare the original Jasper skill's text against the parity table in README.md; add anything missing to `jasper/SKILL.md`

## Phase 1 — Run both, 2 weeks (10 business days)
- Leave the original Jasper running as is.
- Jasper 2.0 runs on demand whenever a #jasper alert lands.
- Each day, compare: did the original flag anything that has **no** row in Jasper Issues? If so, note it in that day's Jasper Runs row (Run By = Human) and fix the Zap's coverage.

**Exit criteria — all must be true:**
- [ ] Every issue the original flagged also appears in Jasper Issues.
- [ ] No issue was alerted in Slack more than once (unless it was reopened).
- [ ] At least one real issue went end to end: logged → diagnosed → fixed or escalated → Resolved.
- [ ] Jesse and Drew are happy with the #operations noise level.

If an item fails, fix it and extend the run by a week.

## Phase 2 — Cut over
- [ ] In the Claude desktop app on the computer that runs the original, **pause** the original Jasper scheduled task. Don't delete it yet.
- [ ] Update Opal's instructions (setup/03-claude-community-account.md, "Opal's part").
- [ ] Post in #operations: Jasper 2.0 is live; the original is paused.

## Phase 3 — Clean up (2 weeks after cutover)
- [ ] No issues missed since cutover → delete the original Jasper scheduled task and its skill.
- [ ] Remove anything that only the original used (for example, its Slack failure-report Zap, if the new error Zap replaced it).
- [ ] Tick the last box in README.md.

## Rollback
At any point: un-pause the original Jasper. Nothing in Jasper 2.0 needs to be undone; the Zap and the log can keep running alongside it.
