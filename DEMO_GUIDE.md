# Presenter checklist

1. Open `/demo`, reset data, then optionally choose **Load sample data** to populate the library and studio review queue. All sample data is fictional.
2. Open **The Headliner: Nairobi**, play the sample trailer, add it to the watchlist and simulate a successful payment. No real payment is made.
3. Watch the sample video and open **My Library** to show purchases, progress and transactions.
4. Open **Watch Live**, select a fictional show and simulate buying a ticket. A sample recording plays only during the configured demo window; edit `lib/events.ts` before the presentation if the fixed dates have passed.
5. Buy a fictional in-person ticket in **Events** and show it in the library. It is not valid for entry.
6. Add a title and price in **Our studio**, then approve the demo review in `/admin`. This does not upload or publish a video. Dashboard figures are illustrative.
7. Show PWA installation guidance in **Profile**. Explain that this is a browser-local prototype and that payment, server-side accounts, device enforcement, protected media and real ticketing are launch work.

The demonstration needs internet access for remote images and sample video. Resetting clears demo transactions and tickets from the current browser. See [README.md](README.md) for the stack, deployment plan, integration requirements and maintenance responsibilities.
