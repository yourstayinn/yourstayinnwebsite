# Owner guide

This is the editing and launch note for YourStayInn. The site is a static Astro build. A normal page change is a Git commit. Merging to `main` on Netlify is a production deploy and spends credits. Use a pull request and its Deploy Preview to review first.

## Change the phone, email or WhatsApp number once

Edit `src/content/settings/site.json`.

- `phoneDisplay`, `phoneTel`, `phoneRaw` for the business phone
- `email`
- `whatsappE164` (447963981976, no plus) and `whatsappDisplay`
- `whatsappMessage` for the prefilled chat

The header, footer, contact page and floating button all read this file.

## Switches that must stay off until you have evidence

- `showFees`: false. The fee string in the file is not rendered while this is false.
- `showStats`: false. Do not add occupancy or direct-booking percentages without your own figures.
- `showTestimonials`: false. Do not add reviews until they are real and you have permission.

## Content the editor can change

At `/admin`, once sign-in works:

- Site settings
- Guides
- Location pages
- FAQs
- Legal pages

Guides, locations, FAQs and legal copy also live as Markdown under `src/content/`.

## Logo

The supplied PNGs are in `src/assets/brand/`. Do not recolour them. Replacing a file with a new export of the same artwork is fine. An SVG is still preferable later. Favicons at 16 and 32 pixels use the building mark because the full logo is illegible that small.

## Forms

Three forms: revenue forecast, landlord enquiry, guest enquiry. They post to Netlify Forms and then to a thank-you page.

After the Netlify site exists:

1. Turn on form detection, then redeploy.
2. Set a notification email to hello@yourstayinn.com and confirm that address.

The forecast form is several steps in the browser. Every field is in the HTML, so it still submits if the steps do not run.

## CMS sign-in (you need to do this once)

GitHub will not let the editor sign in without an OAuth app. Netlify’s old Git Gateway is not the path this site uses. The repo includes two small functions, `/api/decap-auth` and `/api/decap-callback`. They do nothing until you add secrets.

1. Create the Netlify site from this GitHub repo yourself. Do not connect yourstayinn.com yet.
2. In GitHub: Settings → Developer settings → OAuth Apps → New OAuth App. If the org owns the app, use the organisation’s developer settings.
3. Homepage URL: the Netlify site origin, for example `https://YOUR-SITE.netlify.app`.
4. Authorization callback URL: `https://YOUR-SITE.netlify.app/api/decap-callback`.
5. In Netlify environment variables, for Functions:
   - `GITHUB_OAUTH_CLIENT_ID`
   - `GITHUB_OAUTH_CLIENT_SECRET` (mark it secret; never commit it)
6. Redeploy so the functions can see the variables.
7. Open `https://YOUR-SITE.netlify.app/admin/` and sign in with a GitHub user who can push to `yourstayinn/yourstayinnwebsite`.

The build writes the site origin into `base_url` in the CMS config when Netlify provides `URL`. Until a site exists, that value is still the placeholder `https://REPLACE_WITH_NETLIFY_SITE_ORIGIN`.

Editorial workflow opens a pull request instead of committing straight to `main`. Review the Deploy Preview, then merge when you actually want a production deploy.

Local editing, without OAuth: run `npx decap-server` and `npm run dev`, then open `http://localhost:4321/admin/`. `local_backend` is on, so localhost uses that proxy.

Sign-in is set up for the primary Netlify URL. A Deploy Preview has a different address, and GitHub only accepts the callback you registered, so use `/admin` on the primary site URL.

## Indexing

Deploy Previews and branch deploys send `X-Robots-Tag: noindex` and a robots file that disallows crawling. Thank-you pages and `/admin` are noindex on production too.

Production does not send a site-wide noindex. That is what allows indexing after launch. Then:

1. Connect the domain only when email DNS is safe (see below).
2. In Google Search Console and Bing Webmaster Tools, verify the domain and submit `https://yourstayinn.com/sitemap-index.xml`.

Do not add a noindex header to the production context.

## Going live (do not do this during the skeleton review)

- Create the Netlify site and link the repo. Enable Deploy Previews. Leave form detection on.
- Confirm hello@yourstayinn.com receives the form notifications.
- Finish the OAuth steps above if you want to edit in the browser.
- Replace the placeholder register items, especially company details, legal review, and real photos.
- At GoDaddy, record the existing MX, SPF, DKIM and DMARC before any DNS change. Point the web records only, or copy the mail records exactly. A broken MX record stops email.
- One production deploy after DNS, then Search Console. Do not use production deploys to test.
