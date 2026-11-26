# Cravebae

**Saw it. Craved it. Found it.**
Paste (or share) a food reel. Cravebae finds the dish and the spot, then opens it in Google Maps, Zomato or Swiggy.

Mobile-first web app (installable PWA), built for Visakhapatnam, Kakinada, Rajahmundry and East Godavari first.

## What works today (free mode, no API keys, ₹0)

- Paste a reel link and/or its caption, or tap a sample reel.
- On Android, once installed to the home screen, Cravebae appears in Instagram's **Share** sheet (iPhone doesn't allow this for web apps, so iPhone users paste).
- A free caption reader finds the **dish, spot, area and city**. It understands Telugu script, Tenglish and Hindi spellings of local dishes and places (see `src/lib/places.ts`), plus 📍 pins, `Location:` lines, shop names ("Sri Sai Tiffins") and tagged accounts.
- It shows how sure it is and **why**, and every field can be fixed by hand.
- Buttons: Google Maps, Zomato, Swiggy. Plus Share.

### Honest limits
- Instagram gives no public way to read a reel from its link, so free mode only reads the **caption you paste**.
- Zomato/Swiggy links open their search pages for the spot. They have no public deep-link API; test on real phones and adjust `src/lib/links.ts`.

## Later (needs money, parked on purpose)
AI that reads screenshots (and Telugu audio) plugs in at one spot: `src/lib/analyze.ts`. The screens don't change.

## Run it locally
```bash
npm install
npm run dev     # http://localhost:3000
```

## Put it online with Vercel (free)
1. Go to vercel.com and **sign up with GitHub**.
2. Click **Add New → Project**, pick the `CraveBae/CraveBae` repo, click **Import**.
3. Leave every setting as default (Vercel detects Next.js). No environment variables needed yet. Click **Deploy**.
4. You get a `*.vercel.app` link in about a minute. Every push to the main branch redeploys automatically.
5. Domain later: Project → Settings → Domains → add `cravebae.in`.

## Where things live
| File | What it does |
|---|---|
| `src/components/CraveApp.tsx` | All screens: home, scanning, result, edit |
| `src/app/globals.css` | Colours, glow, grain (design tokens at the top) |
| `src/lib/places.ts` | Cities, areas, dishes + their Telugu/Tenglish/Hindi spellings |
| `src/lib/parse.ts` | Free caption reader |
| `src/lib/links.ts` | Maps / Zomato / Swiggy links |
| `src/lib/analyze.ts` | Where AI plugs in later |
| `src/app/manifest.ts`, `public/sw.js` | Install to home screen + share sheet |
