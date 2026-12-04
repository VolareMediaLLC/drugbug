# TODO (owner): finish the St. Joseph set (chi-sjh-ems)

STATUS: still a DRAFT. It opens only in the web preview, never in the iPhone app. Nothing has been changed in the encrypted set.

Do not guess any of these. The agency code must stay out of git, logs, screenshots and chat.

The owner must supply:

1. **Agency code** for St. Joseph. Pass it only through the environment variable `AGENCY_CODE` on your own machine.
2. **perm.by**: who gave the written permission (name and title, or the organization).
3. **perm.date**: the date of the written permission, `YYYY-MM-DD`.
4. **perm.md**: the medical director who signed off.

Then publish (dry run first, no `--write`):

```
AGENCY_CODE=...  node scripts/agproto-publish.js --id chi-sjh-ems --by "..." --date YYYY-MM-DD --md "..."
AGENCY_CODE=...  node scripts/agproto-publish.js --id chi-sjh-ems --by "..." --date YYYY-MM-DD --md "..." --write
```

This sets `draft: false` and `perm: {written: true, by, date, md}` inside the set and re-encrypts it with a fresh nonce, in the same format the app reads (`agpKey` / `agpDecrypt` in `app/app.js`). It also removes the outer `draft` flag that keeps the set out of the phone app (`agpSets()` hides `draft` sets when `NATIVE`).

Over the air (no App Store build, once the 2.0.2 app that can download sets is out): add `--ota N` (N higher than the last one, start at 1) with `--write`. It writes `app/content/agproto-N.json` and points `app/content/manifest.json` at it. Merge those two files to `main` and GitHub Pages serves them; phones pick them up the next time they open. The file is still encrypted and the code is never written.

```
AGENCY_CODE=...  node scripts/agproto-publish.js --id chi-sjh-ems --by "..." --date YYYY-MM-DD --md "..." --ota 1 --write
```

Phones on 2.0.1 or older cannot download sets. They still show only what was built into their copy (the draft, hidden in the app). Only the 2.0.2 build (APP_VERSION 2.0.2, new WEB_SHA) adds the downloader.
