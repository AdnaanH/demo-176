# Churchill TV — comedy, on your terms

**A client presentation prototype for a comedian and their production team.** Churchill TV brings a comedy catalogue, paid viewing, live shows and event tickets into one mobile-friendly, installable web experience. Churchill TV is the proposed name for this staged demo; the visual identity is temporary and awaits the owner's input. Show titles, images, dates, prices, statistics and characters are fictional placeholders and must be replaced with approved, licensed material.

> **Presentation status:** This is a simulated demo, not a public payment or streaming service. It can be hosted for a stakeholder preview, but must not accept real money or be marketed as a secure production service in its current state. No M-Pesa request or real ticket is issued.

## The opportunity

A single home for an established comedian's archive and new work: stand-up specials, sketches, series, behind-the-scenes footage, ticketed live broadcasts and in-person events. Viewers discover a title, preview it, simulate paying in Kenyan shillings and return to their library. The comedian's own team uses a studio workflow and an operations view; this is not a marketplace for multiple creators.

## Client walkthrough (10 minutes)

1. Open `/demo`, choose **Reset demonstration data**, then **Load sample data**. This adds fictional purchases, viewing progress and a review item in this browser. For a clean purchase journey, reset again and skip loading sample data.
2. Visit the homepage to introduce the comedy collection. Open **The Headliner: Nairobi**, watch the sample trailer and save it to the watchlist.
3. Choose **Unlock**, enter a Kenyan-format phone number and select a simulated payment result. On success, open the sample player, pause or seek, and return to **My Library**. Reopen the title to demonstrate saved progress and the simulated transaction. No PIN is requested and no money moves.
4. Open **Watch Live**. The sticky filters use the fictional show schedule to distinguish live, upcoming and ended shows. Select a show and purchase a simulated ticket. During a show's demo window, its ticket unlocks a sample recording; it is not a live broadcast. The finite schedule can expire and should be updated before a presentation in `lib/events.ts`.
5. Open **Events** to demonstrate a fictional in-person ticket purchase. Tickets and live-show access appear in **My Library**. They are not valid for admission.
6. Open **Our studio** and enter a fictional title and price. In `/admin`, approve the pending demo review; the queue status changes, but no video is uploaded or published. Dashboard totals and performance bars are illustrative, not analytics.
7. On a supported phone browser over HTTPS, use the install prompt; on iPhone use Safari's Share → Add to Home Screen. Open **Profile** for installation and browser-access guidance. Video playback needs an internet connection.

All state is browser-local. Clearing storage or using a different browser may remove access; an installed PWA can have separate storage depending on the device. Sample media and artwork are remote and need an internet connection. Use `/demo` to reset after a presentation.

## What is included today

| Area | Demo behavior | Public service needs |
| --- | --- | --- |
| Catalogue | Fictional comedy titles, search, filters, watchlist and sample trailers | Client-owned catalogue, metadata, rights and publishing workflow |
| Payments | Simulated M-Pesa success/failure and local transaction records | Real payment initiation, verified callbacks, reconciliation, refunds and support |
| Viewing | Sample HTML5 video, local access and resume progress | Licensed media, transcoding, adaptive delivery, authenticated entitlements and protected playback |
| Live and events | Fictional schedule, local tickets and sample playback | Live streaming infrastructure, authoritative schedules, inventory, ticket delivery and check-in |
| Library | Purchases, tickets, watchlist and progress in browser storage | Account-backed records, reliable access and recovery across sessions |
| Studio and admin | Local review queue; illustrative metrics | Protected staff roles, content management, real analytics and audit trail |
| PWA | Manifest, icons, install prompt where supported and offline fallback | Device testing, HTTPS, update strategy and accessible offline messaging |

## Technology in this prototype

- **Application:** Next.js 14 App Router, React 18 and TypeScript.
- **Interface:** Tailwind CSS, Lucide icons and responsive layouts.
- **Data:** typed local fixtures and `localStorage`; there is no database or server-side authentication.
- **Video:** HTML5 player using an externally hosted sample, not the comedian's media.
- **PWA:** web manifest, service worker, app icons and a network-failure page. The service worker does not cache paid video or provide offline playback.
- **Operations:** Node.js/npm scripts and a simulated admin screen. Recharts is installed but the current charts are illustrative UI, not a reporting integration.

## Run the demo locally

Install Node.js compatible with the project's Next.js version, then run:

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. On Windows PowerShell, use `npm.cmd` in place of `npm` if the execution policy blocks `npm.ps1`. No credentials are needed. For a production-mode preview of the **demo**, run `npm run build` then `npm run start`. A successful build does not make real payments or content protection operational.

Key routes: `/` home · `/explore` catalogue · `/watch/[id]` title and simulated checkout · `/live` live feed · `/events` tickets · `/library` viewer library · `/creator` production studio · `/admin` operations · `/demo` presentation controls.

## Deployment approach

**Stakeholder preview:** deploy this repository to a Node.js host that supports the Next.js App Router. Run `npm ci`, `npm run build`, then `npm run start`, or use the host's equivalent build and start configuration. Give the preview an HTTPS domain, keep it clearly marked as a demo, and restrict access if it contains private client material. No production payment credentials are configured. Test mobile installation on the actual HTTPS URL; localhost is suitable for local development but a phone needs a reachable secure deployment. See the [Next.js 14 deployment guide](https://nextjs.org/docs/14/pages/building-your-application/deploying).

**Public commercial launch:** first implement and test the integrations and controls below in separate development and staging environments. Provision a production domain and HTTPS, deploy through a reviewed CI pipeline, store secrets in the host's secret manager, set up backups and monitoring, and plan rollback and incident response. Perform end-to-end payment, playback, ticket, accessibility and device recovery tests with real devices and approved sandbox credentials before enabling live transactions. A Node.js host or managed Next.js platform is suitable; choose the provider after confirming video delivery, data location, support and operating costs.

## Integrations and launch work

1. **Accounts and data:** add authenticated viewer and staff accounts, server-side authorization, PostgreSQL/Neon-compatible persistence, migrations, backups and recovery. Replace local fixtures with an approved content and event management workflow.
2. **M-Pesa:** connect an approved [Safaricom Daraja](https://developer.safaricom.co.ke/) integration through server-side services. Verify and reconcile callbacks, handle duplicate and delayed notifications idempotently, record payment state and refunds, and grant access only after confirmed payment. Keep credentials and PINs out of the browser.
3. **Video and live:** secure licensed uploads, transcode adaptive renditions, deliver through a video platform/CDN, and add signed, short-lived playback authorization. Select a live provider with capacity, latency, recording and failover appropriate to the show. Confirm rights for music, guests, artwork and footage.
4. **Single-phone policy:** add a server-controlled account/device registration and replacement process, device limits and short-lived playback sessions. Evaluate DRM on supported devices and browsers. A web app cannot guarantee that another person cannot share credentials or capture a screen; communicate limits and provide recovery for lost phones. Browser storage and fingerprinting are not secure enforcement.
5. **Events:** use authoritative schedules, atomic inventory holds and expiry, validated server-side prices, confirmed-payment ticket issuance, unique signed tickets, duplicate-resistant check-in, cancellation/refund workflows and customer support. Agree the policy for failed or offline check-in.
6. **Business and compliance:** agree pricing, fees, access duration, settlement, customer terms, privacy, tax and retention policies with the client and qualified Kenyan advisers. Verify provider contracts, content rights and accessibility requirements before selling.

## Maintenance and ownership

- **Before each show:** publish and verify schedule, price, ticket capacity, artwork, captions and stream rehearsal; prepare support and a fallback plan.
- **Daily during sales:** review failed/pending payments, reconcile settlements, respond to viewers and monitor playback, ticketing and infrastructure alerts.
- **Regularly:** patch dependencies and infrastructure, review access logs and staff permissions, test backups and restores, rotate secrets, check costs and delivery performance, and update content and policies.
- **After incidents or releases:** document the outcome, restore or refund where appropriate, and verify rollback and recovery procedures. Assign named owners and a support channel before launch.

## Project notes

The temporary brand and mock catalogue are in `lib/data.ts`; fictional events are in `lib/events.ts`; browser state is in `lib/store.ts`. The manifest and service worker are in `app/manifest.ts` and `public/sw.js`. Replace the temporary assets and sample video only with approved, licensed material. See [DEMO_GUIDE.md](DEMO_GUIDE.md) for the short presenter checklist.
