# Demo progress

## Completed

- Stage 1: Next.js foundation, tokens, responsive shell, typed mock catalogue and browser state.
- Stage 2: cinematic homepage, discovery rows, explore search and type filters, title details.
- Stage 3: simulated M-Pesa success/failure flow, transaction records, entitlement state, HTML5 player and resume progress.
- Stage 4: library, watchlist and profile surfaces.
- Stage 5: creator submission portal and admin operations dashboard.
- Stage 6: demo control room, walkthrough documentation and deployment notes.

## Decisions

- Monetary values are integer Kenyan Shilling amounts in the mock model.
- State is intentionally local to the browser so a stakeholder can demo without credentials.
- Artwork is sourced from stable Unsplash image IDs for prototype presentation; production should use licensed, optimized local/CDN assets.
- The player uses Coverr's openly reusable sample video only as a temporary demonstration asset.

## Follow-up before production

Add server-side auth and authorization, a Postgres schema/repositories, signed playback URLs, Daraja webhook verification, secure media storage, content licensing, real payout accounting and automated E2E coverage.
