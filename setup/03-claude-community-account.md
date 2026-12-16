# 3. Claude — community account

Do these steps while signed in to Claude as **community@geekestate.com**.

## Connectors
Connect, signed in as community@:
- **Airtable** — must see the GEM Ops base.
- **Slack** — must be able to post in #operations.

Jasper 2.0 needs nothing else. No computer has to stay awake: everything it touches is a connector.

## Add the skill
Add [`jasper/SKILL.md`](../jasper/SKILL.md) as a skill in the community account's Claude settings (upload the file, or zip the `jasper/` folder if the upload asks for a package).

Check: start a chat and type `Jasper, check open issues`. It should read GEM Ops, sweep the Airtable automations, write a Jasper Runs row, and post to #operations.

## How to run Jasper 2.0
Jasper runs **daily and on demand**, like the original.

**Daily (required).** Create a scheduled task in the community account. It runs in the cloud and does not need a computer, so leave "require this computer" off. Prompt:

> Use the jasper skill. Do a Scheduled run: load memory from GEM Ops, sweep Airtable automations and #operations for failures since the last run, triage every Open and Watching issue, apply only safe fixes, write the Jasper Runs row, and post the summary to #operations. If nothing changed since the last run, write the Runs row and skip the Slack post.

Pick a time outside 7–10am Mountain, when scheduled runs can be delayed; early afternoon (for example 12:40pm Mountain) works well.

**On demand.** When a #jasper alert lands in #operations, open Claude as community@ and say:
> Jasper, look at the new issue.

## Opal's part
Update Opal's instructions so she supervises Jasper 2.0 through the log, not through the old scheduled task:

> To check on Jasper, read the latest row in GEM Ops → Jasper Runs. If any Jasper Issues row has Severity = High, Status = Open, Alerted = true, and no Jasper Runs row has run since its Last Seen, run the jasper skill yourself (On demand) instead of nudging in Slack.
