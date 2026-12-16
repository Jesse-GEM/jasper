# Jasper 2.0 — GEM automation-doctor

Jasper 2.0 replaces the original scheduled-task Jasper. It splits the job in three:

| Layer | What does it | Runs where | Owner account |
| --- | --- | --- | --- |
| Detection: Zapier | Zapier Manager error Zap | Zapier (always on) | community@geekestate.com |
| Detection: Airtable automations, Slack failure reports | Jasper's sweep (Airtable automation run history, #operations) | Claude, every run | community@geekestate.com |
| Memory | `GEM Ops` Airtable base (Jasper Issues, Jasper Runs) | Airtable | community@ (GEM's only Airtable login), GEM North America workspace |
| Diagnosis | Jasper skill in Claude | Claude app, community account (daily cloud run + on demand) | community@geekestate.com |

Why this shape:
- **Event-driven, not polling.** Errors are logged the moment they happen. Nothing depends on one computer being awake.
- **Memory lives in Airtable, not in the agent.** Every run reads the same history, so Jasper never starts from zero.
- **Claude only does the judgment part.** Most days nothing breaks; no agent run is spent confirming that.

## Flow

```
Zap fails ──▶ Zapier Manager "New Zap Error"
              │
              ▼
        Code step: classify error → Issue Key, Error Type, Severity
              │
              ▼
        Airtable: find or create row in Jasper Issues (by Issue Key)
              │  update Times Seen, Last Seen, Latest Error Message
              ▼
        New issue or reopened? ──yes──▶ Slack #operations + tick Alerted
              │
              no ──▶ stop (count goes up silently)

Jasper (Claude, community account), daily and on demand:
  read Open/Watching issues + last 7 runs
  ─▶ sweep Airtable automation runs + #operations failure posts since last run
  ─▶ diagnose ─▶ safe fix or escalate
  ─▶ update Issues ─▶ write a Jasper Runs row ─▶ post summary to #operations
```

## Parity with the original Jasper

| Original Jasper did | Jasper 2.0 does it by |
| --- | --- |
| Monitor Zapier errors | Error Zap logs each one as it happens |
| Monitor Airtable automation errors | Sweep reads Airtable automation run history every run |
| Read failure reports Zaps post to Slack | Sweep reads #operations every run |
| Run daily and on demand | Daily cloud scheduled task + on demand in chat |
| Report to #operations | Same, one message per run, one alert per new issue |
| Auto-apply only safe, reversible fixes | Same rule, plus never repeats a failed fix |
| Always flag expired or broken auth, never fix it | Same rule; flags once, then "still open, day N" |
| Opal fires it when it falls behind | Opal checks Jasper Runs and runs the skill directly |
| Started fresh each run | Reads and writes the GEM Ops log every run |
| Needed one computer awake | Runs in the cloud |

If the original skill does anything not on this list, add it here and to `jasper/SKILL.md` before cutover.

## Airtable

Base **GEM Ops** — `appp3pbTLHBE8OWEB` (workspace GEM North America)

| Table | ID | Purpose |
| --- | --- | --- |
| Jasper Issues | `tblYZY7U48pa5Zllf` | Memory: one row per distinct problem |
| Jasper Runs | `tblF6ogFZF2bdw09w` | Audit trail: one row per Jasper run |

Full field list: [setup/01-airtable.md](setup/01-airtable.md).

## Repo contents

| Path | What it is |
| --- | --- |
| `jasper/SKILL.md` | The Jasper 2.0 skill, to add in the community Claude account |
| `zapier/classify-error.js` | Code by Zapier step that builds the Issue Key |
| `setup/01-airtable.md` | Base schema and the one manual step (share with community@) |
| `setup/02-zapier-error-zap.md` | Step-by-step build of the error Zap in community@'s Zapier |
| `setup/03-claude-community-account.md` | Connectors, skill, daily run, Opal's part, in the community account |
| `SUNSET.md` | Plan to run both Jaspers side by side, then retire the original |
| `CLAUDE.md` | House rules for anyone (or any Claude) working in this repo |

## Status

- [x] GEM Ops base and tables created
- [ ] Error Zap built in community@'s Zapier
- [ ] Jasper skill added to the community Claude account, with Airtable and Slack connected
- [ ] Daily scheduled task created in the community account
- [ ] Original skill checked against the parity table
- [ ] Parallel run (see SUNSET.md)
- [ ] Original Jasper retired

Repo access: Jesse and Drew.
