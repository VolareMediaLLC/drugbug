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

After that: rebuild the iPhone web files, bump the app, and ship per the usual release steps.
