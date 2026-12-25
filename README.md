# Deva Real Properties Website

Modern, mobile-first, static real estate website for **Deva Real Properties** featuring **Future City VIP Open Plots**.

## Pages & Clean Routes
- **`/`** (`index.html`) — Home page with hero banner, Future City VIP Open Plots highlight, Facebook Ads & Site Videos showcase (16:9 horizontal + 9:16 vertical reels with filter tabs and preview modal), and trust/CTA banner.
- **`/projects`** (`projects/index.html`) — Flagship **Future City VIP Open Plots** showcase with interactive photo gallery, amenities, location overview, video/ad preview slots, plus expandable cards for future listings.
- **`/contact`** (`contact/index.html`) — Contact info panel (`83748 76436` click-to-call & WhatsApp) and validated inquiry form (Name, 10-digit Indian mobile number, Job Title / Occupation, Address) displaying the Thank You confirmation immediately on submission.

## Customization Guide
1. **Replace Logo:** Replace `assets/logo-deva.svg` with your official PNG/SVG logo (or update the `<img src="/assets/logo-deva.svg">` path inside the `.brand-logo-slot` container in all three HTML files).
2. **Add Real Site Videos & Facebook Ads:** Replace the modal preview buttons in `index.html` and `projects/index.html` with your live Facebook Post/Ad `<iframe>`, YouTube embed, or `<video>` MP4 source.
3. **Connect Inquiry Form to Backend/Leads:** In `script.js`, look for the `NOTE FOR PRODUCTION:` comment inside the `inquiryForm` submit handler to send leads via `fetch()` to Formspree, Google Apps Script (Google Sheets), or your CRM API before displaying the Thank You panel.
4. **Update Domain:** Once your `.in` domain is live (e.g., `devarealproperties.in`), update the `<link rel="canonical">` and Open Graph URL tags if you choose a different `.in` name.

## Deployment (`.in` Custom Domain)
Zero build step required — deploy this folder directly to:
- **Vercel** (`vercel.json` is pre-configured with `"cleanUrls": true`)
- **Netlify / Cloudflare Pages** (`_redirects` is included)
- **cPanel / Hostinger / Apache** (`.htaccess` is included for clean `/projects` and `/contact` routes)

Then point your `.in` domain's DNS (`A` / `CNAME` records) to your chosen host and enable free SSL/HTTPS.
