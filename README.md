# Pulse Trip website (version 1)

Static site: HTML, CSS, vanilla JavaScript. No build step, no backend, no paid services.

## Status
Pre-registration, no hospital partners. Contact details are placeholders. Legal pages are drafts that must be reviewed by a qualified professional before launch.

## Preview locally
Open `index.html` in Chrome (or use the VS Code "Live Server" extension).

## Publish on GitHub Pages
1. Create a public repository named `pulse-trip` and upload all files, with `index.html` at the repository root.
2. Settings > Pages > Deploy from a branch > `main` and `/(root)` > Save.
3. Open `https://YOUR-USERNAME.github.io/pulse-trip/` and test on a phone.

## Optional features (all off until configured in `js/script.js` CONFIG)
- `whatsappNumber`: shows a floating WhatsApp button and a WhatsApp option in the form.
- `email`: adds an email option in the form.
- `sheetEndpoint`: turns the form into Submit enquiry, saved to Google Sheets. Follow `google-apps-script/SETUP.md`.
- `instagramUrl`, `linkedinUrl`, `facebookUrl`: footer links appear only when filled.
- After buying your domain, update the `og:image` address in each page's `<head>` (currently the github.io address).

## Before launch
- Add real contact details: edit `CONFIG` at the top of `js/script.js` (WhatsApp number digits only, and email), then replace the `[... coming soon]` placeholders in `contact.html`, `privacy-policy.html` and `terms.html`. Test them first.
- Get legal review of `privacy-policy.html`, `terms.html` and `medical-disclaimer.html`, then remove the red draft notes.
- Do not add hospital names, logos, doctors, reviews, testimonials or 24/7 support claims until verified and authorised.
- Add licensed images only (record source and licence). Optionally add an Open Graph image with an absolute URL.
- Run the checklist below.

## Notes
- The enquiry form validates in the browser and prepares a message; it never claims delivery. Do not add medical-record or passport uploads to a static site.
- The custom `404.html` uses relative paths; on GitHub Pages project sites it may display unstyled for deeper URLs. Acceptable for v1.
- Future languages: keep copy in the HTML per page; when adding Arabic (set `dir="rtl"`), Bengali, Nepali, Sinhala or Swahili, use qualified human translators for medical and legal text.

## Testing checklist
- [ ] Every page loads; all header/footer links work
- [ ] Mobile menu opens/closes (button and Escape)
- [ ] Contact form validates; hand-off text correct; no "received" claims
- [ ] Layout at ~360px, 768px, 1280px widths
- [ ] Keyboard-only navigation, visible focus
- [ ] No broken images or console errors
- [ ] Live GitHub Pages URL works on phone and desktop
- [ ] All claims accurate, verifiable and authorised
