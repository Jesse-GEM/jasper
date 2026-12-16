# Retiring the original Jasper

The original Jasper is a scheduled task in the Claude desktop app on one computer (Jesse's account), set to require that computer. Nothing is switched off until Jasper 2.0 has proven itself side by side.

## Phase 0 — Set up (about 45 minutes)
- [x] Log tables and "Jasper — log events" automation built in GEM CRM
- [x] Repo on GitHub
- [ ] Review and turn on "Jasper — log events" ([open](https://airtable.com/appFmnMtGPBs6uvWv/wfldRIi8R3k2G7hY3))
- [ ] Publish the failure step on 5.0: Organic app received (click Update), then add it to the other key automations (`airtable/failure-step.md`)
- [ ] Build the two Zaps and run their test (`setup/zapier.md`)
- [ ] Set up Claude as community@: Airtable, Slack, jasper skill (`setup/claude.md`)
- [ ] Update Opal's instructions (`setup/claude.md`)
- [ ] Compare the original Jasper skill's text with the parity table in README.md; add anything missing to `jasper/SKILL.md`
- [ ] Delete the unused GEM Ops base (`appp3pbTLHBE8OWEB`)

## Phase 1 — Run both, 2 weeks (10 business days)
- Leave the original Jasper running.
- Jasper 2.0 works each new issue when its alert lands.
- Each day: did the original flag anything with **no** row in Jasper Issues? If so, find which source missed it (missing failure step, Zap filter) and fix that.

**Exit criteria — all true:**
- [ ] Every issue the original flagged also appears in Jasper Issues.
- [ ] No issue alerted more than once, unless it was reopened.
- [ ] At least one real issue went end to end: logged → diagnosed → fixed or drafted → published → Resolved.
- [ ] #operations noise is acceptable to Jesse and Drew.

If one fails, fix it and add a week.

## Phase 2 — Cut over
- [ ] In the Claude desktop app on the original's computer, **pause** the original Jasper scheduled task.
- [ ] Post in #operations: Jasper 2.0 is live; the original is paused.

## Phase 3 — Clean up (2 weeks after cutover)
- [ ] Nothing missed → delete the original scheduled task and its skill.
- [ ] Remove anything only the original used.
- [ ] Optional: set up the fully automatic wake-up (`setup/claude.md`, "Later").

## Rollback
Un-pause the original. Jasper 2.0's logging can keep running alongside it.
