# Claude — community account

Do this signed in to the Claude app as **community@geekestate.com**. Claude Code isn't needed.

## Connectors
Connect as community@:
- **Airtable** — must see the GEM CRM base.
- **Slack** — must post in #operations.

## Skill
Add [`jasper/SKILL.md`](../jasper/SKILL.md) as a skill in the community account's Claude settings (upload the file, or zip the `jasper/` folder if a package is asked for).

## Waking Jasper
Jasper doesn't run on a timer. He's woken when there's an issue:

- **When an alert lands in #operations:** open Claude as community@ and paste the alert, or say
  > Jasper, take the newest open issue.
- **When someone asks in Slack:** same, with the thread link.
- **Opal:** see below.

Every run reads the issue's history from Jasper Issues first, so nothing is lost between runs.

**Optional weekly review** (not required): a scheduled task in the community account, cloud only, no computer. Prompt:
> Use the jasper skill. Do the weekly review: list issues that aren't Resolved, post one "still open" summary to #operations, move Watching issues with no new events for 3 days to Resolved, and write a Jasper Runs row with Trigger = Weekly review.

## Opal's part
Replace Opal's old "check and fire automation-doctor's scheduled task" instruction with:
> To supervise Jasper, look at GEM CRM → Jasper Issues. Any issue with Alerted ticked and Status = Open for more than 2 hours, with no Jasper Runs row linked since its Last Seen, hasn't been picked up: run the jasper skill on it yourself (Trigger = Opal) instead of nudging in Slack.

## Later: fully automatic wake-up
Airtable automations have an action that invokes a Claude agent directly. Once the basics are proven, the "Jasper — log events" automation could wake Jasper itself for each new issue, with no human step. That needs a Claude API key stored as an Airtable secret and the agent set up on Claude's side. Not set up yet; test it after the side-by-side run.
