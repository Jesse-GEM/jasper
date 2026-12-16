# Adding the failure step to an automation

Each automation gets one extra action in its **If this automation fails** section. When the automation fails, that action writes a row to Jasper Events, and the log takes it from there. About 1 minute per automation.

## Recipe (Airtable editor, GEM CRM)
1. Open the automation (links below).
2. Scroll below the last action to **If this automation fails** → **Add action** → **Create record**.
3. Table: **Jasper Events**. Fill these fields:
   | Field | Value |
   | --- | --- |
   | Event | the automation's name (type it) |
   | Automation | the automation's name, exactly (type it) |
   | Source | Airtable automation |
   | Failed Step | insert failure detail → **Failed step name** |
   | Error Message | insert failure detail → **Error message** |
   | Error Link | insert failure detail → **Run URL** |
4. Click **Update** (top right) to publish.

Use `5.0: Organic app received` as the model: its draft already has this step. Open it, check the step, and click **Update** to publish it.

You can also ask Jasper to add the step to any automation; he edits the draft and you click Update.

## Key automations

Scripts first (they break most), then core member and application flows. One-off event invites are left out.

| Automation | Type | Link |
| --- | --- | --- |
| 5.0: Organic app received | no-code | **done in draft — click Update** · https://airtable.com/appFmnMtGPBs6uvWv/wflsnwCOmR4cB4KUM |
| Chargebee Status & Plan Sync | script | https://airtable.com/appFmnMtGPBs6uvWv/wfls9cEAbMV1ue660 |
| MN MEMBER DATA SYNC | script | https://airtable.com/appFmnMtGPBs6uvWv/wflqKjF2b6CdtyFyP |
| MN custom field update | script | https://airtable.com/appFmnMtGPBs6uvWv/wflCoo0SbuMPWObbV |
| Mailchimp sync when record created | script | https://airtable.com/appFmnMtGPBs6uvWv/wfltp58pSNRjkJ4Jw |
| Mailchimp update when record changes | script | https://airtable.com/appFmnMtGPBs6uvWv/wfl5zLOaUVrUuIDpy |
| Mailchimp Backlog update | script | https://airtable.com/appFmnMtGPBs6uvWv/wfl7dEPVATO5fSLk8 |
| GEM Ventures applicant → Primer pipeline | script | https://airtable.com/appFmnMtGPBs6uvWv/wfllpq3FLfvNvnBct |
| Day 30 → Ghost (Free Crystal) | script | https://airtable.com/appFmnMtGPBs6uvWv/wflyOyGcV4yETt9JM |
| Joined GEM → turn off Crystal (Ghost) | script | https://airtable.com/appFmnMtGPBs6uvWv/wflnUVDbfgD7ptTWk |
| Weekly sweep: active members off Crystal (Ghost) | script | https://airtable.com/appFmnMtGPBs6uvWv/wflQPzgRowCDKhZi7 |
| Application -> Member record linking | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflsILoDi4QBu22SY |
| Link Referral App to Member | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wfl9bs3Dr8US8vkwS |
| Link additional member to parent | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflNiyQZiM6Omle7p |
| Create Application Record on Sales Stage Change | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflDoybqkF4kojFjK |
| Member Closed - Won → Application Converted | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflnDqVmgXsY1447c |
| Stamp Converted Date on conversion | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflHhfDvvg5R1Ykal |
| Set 90-Day Tracking Active on new Applications | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflzVivsaVAZ5wa37 |
| Auto-close: 90-Day Expiry → Lost | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wfleTF1swlEfCGNDH |
| Re-set Primer → Member Sales Stage = Application | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflI9Loqfw5egH2ui |
| AR status sync — propagate to shared Customer Id (from Zapier) | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wfli8BFeSBhlroYch |
| Automatic Member Introduction Email | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflU5lQQJrowlVKlV |
| Scholarship 30-Day Renewal Reminder | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflK6Yz0LCq928fXP |
| Peer Circles 2027: link application to Member | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflLAvbdPxqWpcs36 |
| Peer Circles 2027: thank-you email to applicant | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflQQHtBBRmBqHcJ2 |
| Peer Circles 2027: add Fit member to outreach pipeline | no-code | https://airtable.com/appFmnMtGPBs6uvWv/wflBn3ZyRC6F3ABt3 |

Lower priority, add when convenient: Peer Circle application form, I've ben referred email notification, I want to refer someone notification, Send Email Every 24 Hours Until Record Matches Conditions, Referral payment done thanks email.

Do **not** add a failure step to "Jasper — log events" itself (a failing logger would log into itself).

## Other bases
Almost all GEM automations live in GEM CRM. An automation in another base can't write to Jasper Events directly; give it a failure step that posts to #operations with "#jasper" and the failure details instead, and the Slack Zap will log it.
