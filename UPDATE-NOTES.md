# XWADDA Updated Project

This folder is a complete project root. Upload the contents of this folder to the root of the GitHub repository, then let the host redeploy the app.

## Included fixes

- Admin operation cards are rendered expanded so their contents are visible on first load.
- Homepage logo uses its natural proportions without clipping or scale offsets.
- Homepage converter and escrow fee calculator use aligned, responsive fields and readable surfaces.
- Stylesheet URLs were updated so browsers fetch the repaired styles instead of stale cached copies.
- Existing escrow fee calculations and the rest of the server source are preserved.

The folder includes `.env.example` but does not include live `.env` secrets. Configure production secrets in the hosting environment. Do not upload `server.js.corrupt-backup.txt` from the parent project folder.