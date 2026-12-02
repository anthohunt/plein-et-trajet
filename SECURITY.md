# Security

Please report a vulnerability privately through GitHub: **Security → Report a vulnerability** on this repository. Do not open a public issue for it.

Scope: the web app (`src/`), the Android wrapper (`android/`), the Supabase functions and migrations (`supabase/`) and the Vercel relays (`api/`).

Known, documented trade-off: the Romanian relay (`api/relais-ro.js`) accepts the official price site's certificate without verifying it, because that site serves an invalid certificate chain. It only reads public price data. See `docs/SOURCES-DONNEES.md`.
