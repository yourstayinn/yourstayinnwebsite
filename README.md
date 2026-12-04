# YourStayInn website

Static site for [yourstayinn.com](https://yourstayinn.com). Astro, Tailwind CSS, Netlify.

Landlord pages come first. Guests use [Book Your Stay](/stay/). The main action is a free revenue forecast. The fee figure, performance stats and testimonials stay off until they are confirmed.

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Node 22. The build publishes `dist/`.

## Deploy

`netlify.toml` builds with `npm run build` and publishes `dist`. Deploy Previews and branch deploys copy a headers file that sends `X-Robots-Tag: noindex`. Production does not. Thank-you pages, the 404 and `/admin` are noindex in both.

Do not deploy to production to test. Do not connect the domain or change DNS from this repository.

Indexing at launch: ship a production deploy with the production headers (no site-wide noindex), then submit `https://yourstayinn.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools. Details are in `docs/owner-guide.md`.

## Editing

Contact details and the fee, stats and testimonial switches are in `src/content/settings/site.json`. Guides, locations, FAQs and legal pages are Markdown in `src/content/`. The browser editor is at `/admin` after the GitHub OAuth steps in `docs/owner-guide.md`.

## Forms

Forecast, landlord enquiry and guest enquiry are normal HTML forms with `data-netlify="true"`, a hidden `form-name`, and a honeypot. They need form detection turned on in Netlify, then a redeploy, before submissions are stored. Notifications go to hello@yourstayinn.com once that address is confirmed in the Netlify form settings.

## Placeholders

See `placeholder-register.md`. The logo files are the official artwork. Interior photos are Unsplash placeholders, not managed properties.
