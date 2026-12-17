# Service request receiver

The website is static (GitHub Pages), so it has no server of its own. Requests are
delivered through a Google Form that lives in Nourhan's own Google account, and every
submission is copied into a Google Sheet she can open from her phone. No third-party
form service, no monthly limit to think about, and nothing to install.

## What exists

| Item | Value |
| --- | --- |
| Form (edit) | https://docs.google.com/forms/d/1y-M5vT9JdwCrUKL4I76fpMX6kQSE3y5DSt-GBOkL4ug/edit |
| Form (public link) | https://docs.google.com/forms/d/e/1FAIpQLSeo7yDHKUpM_89J-GpRUGYtuBG9OCFwlVLfM1rdIjRW-CddeQ/viewform |
| Responses sheet | https://docs.google.com/spreadsheets/d/1EGxE4ap4wLHQSGk7BtkXUpC6Xa0lxFo4gaIxOncB6Zg/edit |
| Account that owns both | nourhanmatwally07@gmail.com |

The form asks four things: name, email, service, project description. The site's own
request page asks the same four, styled to match the brand, and posts to this form.

## How the site posts to it

`content/site.json` carries the endpoint and the field ids:

```json
"form": {
  "endpoint": "https://docs.google.com/forms/d/e/1FAIpQLSeo7yDHKUpM_89J-GpRUGYtuBG9OCFwlVLfM1rdIjRW-CddeQ/formResponse",
  "fields": {
    "name": "entry.618859503",
    "email": "entry.1382629081",
    "service": "entry.1243181966",
    "message": "entry.225955685"
  }
}
```

The page posts `application/x-www-form-urlencoded` with `mode: "no-cors"`, which Google
accepts from any origin without a preflight. The browser cannot read Google's reply, so
the page shows the thank-you state after a successful send and always keeps a direct
email link underneath it as a fallback.

## Changing the receiver later

1. Edit the form. Keep the same four questions if you want the site to keep working.
2. If the questions change, get the new field ids: open the public form link, view the
   page source, and read `FB_PUBLIC_LOAD_DATA_`; each question lists its `entry` number.
3. Update `endpoint` and `fields` in `content/site.json`. Nothing else changes.

## Alternative: Apps Script (not in use)

`form/apps-script.gs` is a small receiver that appends to a Sheet and emails a
notification, with a JSON API instead of Google Forms. It is kept here for later. It is
not deployed: deploying it needs an OAuth approval from Nourhan's Google account
(the consent screen asked for two-step verification, so it was left alone).

## Test data

The sheet contains one row labelled `TEST ROW - please ignore (build check)`. It is the
submission used to prove the path works end to end and can be deleted at any time.
