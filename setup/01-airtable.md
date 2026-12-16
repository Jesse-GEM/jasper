# 1. Airtable — GEM Ops base

**Done:** the base and both tables exist. **One manual step left:** share it with the community account.

## Share with community@
1. Open the **GEM Ops** base (workspace GEM North America).
2. Share → invite `community@geekestate.com` as **Editor**.
3. Sign in to Airtable as community@ once and accept the invite. Zapier and Claude both connect to Airtable through this login.

## Schema

Base `appp3pbTLHBE8OWEB`

### Jasper Issues — `tblYZY7U48pa5Zllf`

| Field | Type | Written by | Notes |
| --- | --- | --- | --- |
| Issue Key (primary) | Text | Zap | `Platform \| Automation \| Error Type`. The Zap finds rows by this. |
| Automation | Text | Zap | Zap or automation name |
| Platform | Single select | Zap | Zapier, Airtable, Mailchimp, Mighty, GitHub Actions, Other |
| Error Type | Single select | Zap | Auth expired, Rate limit, Missing data, Field mismatch, Timeout, Zap turned off, Other |
| Status | Single select | Zap, Jasper | Open, Watching, Resolved, Won't fix |
| Severity | Single select | Zap, Jasper | High, Medium, Low |
| Times Seen | Number | Zap | +1 on every failure |
| First Seen | Date/time | Zap (on create) | |
| Last Seen | Date/time | Zap | |
| Days Open | Formula | — | Days since First Seen while Open or Watching |
| Latest Error Message | Long text | Zap | |
| Error Link | URL | Zap | Link to the failed run |
| Diagnosis | Long text | Jasper | Current read on the cause |
| Fixes Tried | Long text | Jasper | Dated log; failed fixes are never repeated |
| Lessons | Long text | Jasper, humans | Edit this to teach Jasper |
| Alerted | Checkbox | Zap | Stops repeat Slack alerts |
| Jasper Runs | Link | Jasper | Back-link from Runs |

### Jasper Runs — `tblF6ogFZF2bdw09w`

| Field | Type |
| --- | --- |
| Run Time (primary) | Date/time |
| Run Type | Single select: On demand, Scheduled |
| Run By | Single select: Jasper 2.0, Jasper (original), Human |
| Issues Reviewed, New, Recurring, Fixed, Escalated | Number |
| Summary | Long text |
| Slack Link | URL |
| Issues | Link to Jasper Issues |

## Suggested views (optional, 2 minutes)
- **Issues → Open now:** filter Status is Open or Watching, sort Severity then Last Seen (newest first).
- **Runs → Latest:** sort Run Time newest first.

## Housekeeping
Once a year, delete Jasper Runs rows older than 12 months. Keep Jasper Issues.
