# Jasper 2.0 — GEM automation-doctor

Jasper 2.0 replaces the original scheduled-task Jasper. Failures write themselves to a log in GEM CRM the moment they happen. Jasper works from that log: every time he's woken he reads the issue's full history, fixes or escalates, and writes back. He never starts from zero, and no daily run or always-on computer is needed.

## How it works

```
 Airtable automation fails ──▶ its "If this automation fails" step ─┐
 Zap errors / turns off ─────▶ Zapier error Zap ────────────────────┼──▶ Jasper Events (new row)
 Someone posts "#jasper …" ──▶ #operations Slack Zap ───────────────┘          │
                                                                               ▼
                                              "Jasper — log events" automation (Airtable)
                                              • one Jasper Issues row per distinct problem
                                              • counts repeats, reopens closed issues
                                              • alerts #operations once per new/reopened issue
                                                                               │
                                                                               ▼
                                     Jasper (Claude app, community@) is woken by the alert
                                     • reads the issue, its history, fixes tried, lessons
                                     • diagnoses (automation config + run history)
                                     • fixes data directly; drafts script/config fixes for you to publish
                                     • flags auth; writes exact Zapier fix steps
                                     • writes back to the issue, logs a Jasper Runs row, replies in Slack
```

## Where things live

| Piece | Where | Owner |
| --- | --- | --- |
| Log tables: Jasper Events, Jasper Issues, Jasper Runs | GEM CRM base `appFmnMtGPBs6uvWv` | community@ (GEM's only Airtable login) |
| Logging automation "Jasper — log events" | GEM CRM, [open](https://airtable.com/appFmnMtGPBs6uvWv/wfldRIi8R3k2G7hY3) | community@ |
| Failure step on each automation | GEM CRM automations | community@ |
| Zapier error Zap, #operations Slack Zap | Zapier | community@ |
| Jasper skill, connectors | Claude app | community@ |
| This repo | github.com/Jesse-GEM/jasper | Jesse and Drew |

## What Jasper does with an issue

| Problem | Jasper | You |
| --- | --- | --- |
| Bad or missing data in a record | Fixes the record | Nothing; he reports it |
| Script bug in an Airtable automation | Edits the draft script, posts what changed | Review, click **Update** in Airtable |
| Broken no-code automation config | Corrects the draft | Click **Update** |
| Expired or broken connection | Flags it with the exact reconnect step; never fixes | Reconnect |
| Zapier error | Diagnoses, writes exact fix steps | Apply in Zapier |
| Temporary error (rate limit, timeout) | Marks Watching; closes if it doesn't return | Nothing |
| A person's Slack report | Replies in the thread, asks one question if needed, then works it like any issue | Answer if asked |

## Parity with the original Jasper

| Original Jasper | Jasper 2.0 |
| --- | --- |
| Monitored Zapier errors | Error Zap logs each one instantly |
| Monitored Airtable automation errors | Each automation's failure step logs instantly |
| Read failure reports posted to Slack | #operations Slack Zap logs them |
| Ran daily and on demand | Wakes on each new issue, plus on demand; optional weekly review |
| Reported to #operations | One alert per new issue; one summary per run; replies in threads |
| Auto-applied only safe, reversible fixes | Same; config and script changes go to drafts you publish |
| Always flagged auth, never fixed it | Same; flags once, then "still open, day N" |
| Opal fired it when it fell behind | Opal checks for alerted issues with no Jasper Runs row and runs the skill |
| Started fresh each run | Reads and writes the log every run |
| Needed one computer awake | Nothing local; runs in the Claude app |

If the original skill does anything not on this list, add it here and to `jasper/SKILL.md` before cutover.

## Repo contents

| Path | What it is |
| --- | --- |
| `jasper/SKILL.md` | The Jasper skill, to add in the community Claude account |
| `airtable/log-events.js` | Script inside the "Jasper — log events" automation (source of truth) |
| `airtable/failure-step.md` | Recipe and list for adding the failure step to each automation |
| `setup/zapier.md` | The two Zaps to build in community@'s Zapier |
| `setup/claude.md` | Connectors, skill, how to wake Jasper, Opal's part |
| `SUNSET.md` | Side-by-side run and retirement of the original Jasper |
| `opal/SKILL.md` | Opal: morning relationship brief across Jesse's, Drew's and community@'s touchpoints; supervises Jasper, inboxes and contacts |
| `ruby/SKILL.md` | Ruby: morning pipeline digest in #notifications toward 10 new members a week; drafts follow-ups |
| `contacts/` | Contacts review: unknown email contacts to Members leads via #making-it-rain (replaces the Email Lead Tracker Zap) |
| `CLAUDE.md` | IDs and house rules for anyone working in this repo |

## Status

- [x] Log tables created in GEM CRM
- [x] "Jasper — log events" automation built (off, awaiting review)
- [x] Failure step added to the draft of 5.0: Organic app received (awaiting **Update**)
- [ ] Turn on "Jasper — log events"
- [ ] Add the failure step to the remaining key automations (`airtable/failure-step.md`) and click **Update** on each
- [ ] Build the two Zaps (`setup/zapier.md`)
- [ ] Set up the community Claude account (`setup/claude.md`)
- [ ] Delete the unused **GEM Ops** base (`appp3pbTLHBE8OWEB`), an earlier draft of this log
- [ ] Side-by-side run, then retire the original (`SUNSET.md`)
