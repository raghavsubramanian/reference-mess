# The Reference Mess — Static Site

A fast, mobile-first single-page site with zero build steps or frameworks.

## Files
- `index.html` — The manifesto, landscape scan, 6 builder tracks, roadmap, and founding intro form
- `styles.css` — Responsive editorial styling
- `script.js` — Filter tabs, mobile menu, copy-link helper, and signup configuration
- `README.md` — This setup guide

## 1. Wire Up Signups (Takes 30 Seconds)
Open `script.js` and edit `SITE_CONFIG` at the top:

- **Option A (Recommended): Google Form or Tally**
  Set `formUrl: "https://tally.so/r/your-id"` — automatically replaces the inline intro generator with a clean direct button.
- **Option B: WhatsApp / Email**
  Leave `formUrl: ""` and set `whatsappNumber: "91XXXXXXXXXX"` and/or `contactEmail: "you@example.com"` — adds one-click send buttons after someone fills out the 4-field intro form.
- **Option C: Zero config**
  Leave all three blank — the form generates a copy-ready intro message they can paste straight back into your DM.

## 2. Publish Free in 2 Minutes
- **Netlify Drop:** Drag the `site/` folder onto `https://app.netlify.com/drop` and get a shareable URL immediately.
- **GitHub Pages:** Push the contents of `site/` to a public GitHub repo, then enable **Settings → Pages → Deploy from branch (`main`)**.
- **Cloudflare Pages / Vercel:** Connect the repo and set the publish directory to `site` (no build command needed).

## 3. Preview Locally
Open `site/index.html` directly in your browser.
