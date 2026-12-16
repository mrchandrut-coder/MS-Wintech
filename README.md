# MS WINTECH Website — Version 2.0

Premium navy-and-gold business website for MS WINTECH uPVC Windows & Doors, Mangadu, Chennai.

## What's new in v2.0
- Premium dark navy and gold visual system across the complete website.
- Responsive navigation and mobile-friendly layouts.
- Product collection cards and design inspiration gallery.
- WhatsApp enquiry form that prepares a message for the customer to review and send.
- Click-to-call and WhatsApp contact links.
- FAQ section with expandable answers.
- Google Maps search link for the supplied business address.
- Page title, description, Open Graph metadata and canonical URL.
- GitHub Actions workflow for automatic GitHub Pages deployment.
- Fixed logo asset path for the GitHub Pages repository subpath.

## Run locally
Install Node.js 22 or later, then run:

```bash
npm install
npm run dev
```

## Build locally

```bash
npm run build
npm run preview
```

The production website is generated in `dist/`.

## GitHub Pages deployment
This project is configured for the repository path `/MS-Wintech/`.

1. Upload the complete contents of this folder to the `main` branch of the `MS-Wintech` repository.
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. Open **Actions** and wait for `Deploy MS WINTECH Website` to complete successfully.
5. The expected URL is `https://mrchandrut-coder.github.io/MS-Wintech/`.

If the repository name changes, update `base` in `vite.config.js` to `/<exact-repository-name>/` and update the canonical URL in `index.html`.

## Business details currently shown
- Phone / WhatsApp: +91 73056 09279
- Address: No. 80, K.K. Nagar, Mangadu, Chennai – 600122
- Starting price shown in the supplied promotion: ₹700 / sq. ft. (not published as a website price; confirm before adding)

All business details above were transcribed from the promotional material supplied in the conversation. The business owner must verify the phone number, address, product range, service areas, installation scope, pricing and claims before the public launch.

## Important launch checklist
- Replace generic stock photographs with real, owner-approved MS WINTECH product and installation photographs.
- Use the original high-resolution logo supplied/approved by the business.
- Confirm every product type and performance claim with the owner; no warranty, certification or technical specification is invented here.
- Confirm the business address and Google Maps pin; the current Maps link is a search for the supplied address, not a verified business pin.
- Test the enquiry form, phone and WhatsApp links on desktop and mobile.
- Obtain the client's approval for all content before connecting their purchased domain.

## Enquiry form privacy
The enquiry form does not store submissions in a database. It opens WhatsApp with a pre-filled draft, and the visitor chooses whether to send it.

## Tech stack
React 18, Vite 6, plain CSS and Lucide React.
