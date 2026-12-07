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

`netlify.toml` builds with `npm run build` and publishes `dist`. Deploy Previews, branch deploys and the preview site copy a headers file that sends `X-Robots-Tag: noindex`. Only a production build whose main address is yourstayinn.com does not (`src/lib/deploy-target.mjs`). Thank-you pages, the 404 and `/admin` are noindex in both.

Do not deploy to production to test. Do not connect the domain or change DNS from this repository.

Indexing at launch: ship a production deploy with the production headers (no site-wide noindex), then submit `https://yourstayinn.com/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools. Details are in `docs/owner-guide.md`.

## Editing

Contact details and the fee, stats and testimonial switches are in `src/content/settings/site.json`. Page copy is in `src/content/pages/*.json`, shared header, footer and repeated sections in `src/content/shared/*.json`, landing pages in `src/content/more-pages/`, and guides, locations, FAQs and legal pages are Markdown in `src/content/`. Link destinations, form names and field names stay in the `.astro` files. The browser editor (Decap CMS) is at `/admin/`; set-up and everyday use are in `docs/owner-guide.md`. After changing the editor layout in `scripts/cms/build-config.mjs`, run `npm run cms:config`; `npm run cms:check` confirms every piece of copy has a field.

## Forms

Forecast, landlord enquiry and booking enquiry (Book Your Stay) are normal HTML forms with `data-netlify="true"`, a hidden `form-name`, and a honeypot. They need form detection turned on in Netlify, then a redeploy, before submissions are stored. Notifications go to hello@yourstayinn.com once that address is confirmed in the Netlify form settings.

## Placeholders

See `placeholder-register.md`. The logo files are the official artwork. Interior photos are Unsplash placeholders, not managed properties.
