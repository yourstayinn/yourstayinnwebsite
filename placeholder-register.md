# Placeholder register

Items still needed before launch. Supplied items are marked supplied.

| ID | Location | Item needed | Owner | Status |
|---|---|---|---|---|
| P01 | Header, footer, favicon, share image | Official logo | Tharusha | **Supplied.** Square marks, 3 Dec 2026, stored unchanged in `src/assets/brand/`. On-light for white backgrounds. On-dark still used for the footer. Navy-background file used whole for the Open Graph image and the Apple touch icon. Favicons at 16px and 32px are a square crop of the building mark. Horizontal header logo supplied 4 Dec 2026 and stored cropped, with its original colours, as `src/assets/brand/logo-horizontal.png`. Header only. Do not recolour or redraw the mark. |
| P02 | Home hero | Photograph of a managed property or a real local scene | Tharusha | Stock placeholder. Unsplash photo `1600210492486-724fe5c67fb0`, [Unsplash Licence](https://unsplash.com/license). Not a YourStayInn property. |
| P03 | About | Founder photo and biography | Tharusha | Not used. Since edit7 the About page has no team profiles or founder name, by request. `founderName` stays in settings but is not rendered. |
| P04 | Footer and legal | Company number, registered office, VAT status | Tharusha | Company number 17597839 and registered office 20 Wenlock Road, London, N1 7GU confirmed 5 Dec 2026 and shown in the footer and on the policy pages. VAT number still empty and not shown. |
| P05 | Trust | Real reviews, with permission | Tharusha | Homepage client-review placeholders have been removed. Guest reviews remain on Book Your Stay and About, quoted from Kandy Property Group and labelled as such. `showTestimonials` stays false. Do not add reviews until they are real and you have permission. |
| P06 | Trust | A real, dated case study | Tharusha | Not on the site. |
| P07 | Stats | Occupancy and direct-booking share, from YourStayInn’s own records | Tharusha | Hidden. `showStats` is false. Values in settings are empty. |
| P08 | Fees | Fee percentage, VAT treatment, onboarding cost, minimum term | Tharusha | Hidden. `showFees` is false. The settings file holds `managementFee` for a later switch. It is not rendered. |
| P09 | Services | The actual list behind “20+ platforms” | Tharusha | Homepage shows Airbnb, Booking.com, Vrbo, Expedia and SilverDoor as text wordmarks only, pending approval. Not partnerships and not confirmed live listings. Official logo files were not used. |
| P10 | Location pages | Local photographs for Milton Keynes, Bedford, Northampton and Luton | Tharusha | Not used. Town pages are text so a stock skyline is not presented as the town. |
| P11 | How it works and forecast | Go-live timeframe and forecast turnaround | Tharusha | Not stated as a number of days. Public copy says the date is agreed after the forecast. |
| P12 | Book Your Stay | Photographs of real guest-ready properties | Tharusha | Stock placeholders. Apartment: Unsplash `1502672260266-1c1ef2d93688`. Bedroom: Unsplash `1522771739844-6a9f6d5f14af`. Both [Unsplash Licence](https://unsplash.com/license). Not YourStayInn properties. |
| P17 | Book Your Stay | Photographs and reviews carried over from the Kandy Property Group Find Your Stay page | Tharusha | Reused with the owner's permission on 5 Dec 2026. Five category images (corporate, contractor, relocation, family, map pins) are stock photographs, not YourStayInn or Kandy properties. Three guest reviews are quoted word for word and labelled as reviews for Kandy Property Group. No review structured data. The hero uses the existing bedroom placeholder because the Kandy hero image shows Kandy branding. |
| P18 | About | Photograph of a real YourStayInn property | Tharusha | About hero reuses the stock placeholder `living-room.jpg` (Unsplash, same as the homepage hero). Not a YourStayInn property. The page has no team profiles, founder name, stats or years in business. Reviews are the three Kandy Property Group reviews from P17, labelled as such. |
| P13 | Footer | Facebook, LinkedIn and Instagram profile URLs | Tharusha | URLs still needed. Icons are now visible on all builds as plain, non-linked spans (no dashed placeholder styling). Once a URL is added to `socials.facebook`, `socials.linkedin` or `socials.instagram` in `site.json`, that icon becomes a link with an aria-label such as "YourStayInn on Facebook". Remind the owner in a week if the URLs have not arrived. |
| P14 | Privacy | ICO registration number and a solicitor’s review of the legal pages | Tharusha | ICO registration number ZC311221 confirmed 5 Dec 2026 and shown on the Privacy Policy. Solicitor review of the legal pages is still pending. |
| P19 | Privacy Policy, Terms of Service, Cookie Policy | Approved policy wording | Tharusha | Still a draft pending review (preview banner remains). Confirmed and inserted: company number 17597839, registered office 20 Wenlock Road, London, N1 7GU, ICO ZC311221, Google Workspace as the email provider, Netlify as the forms and hosting provider. Still pending: transfer safeguards, 24-month enquiry retention (shown as an example to confirm), guest booking terms, confirmation that no analytics or tracking will be added, and a solicitor review. /terms/ redirects (301) to /terms-of-service/. |
| P20 | FAQs | Guest questions added in edit8, plus the towns answer updated in edit9 | Tharusha | Three new guest FAQs from edit8 still need a wording review. "Which towns can I stay in?" was rewritten on 5 Dec 2026: stays can be arranged anywhere in the UK through the nationwide network. The FAQPage JSON-LD uses the visible answer. |
| P15 | Guest care | Confirm whether guest communication is staffed out of hours | Tharusha | Copy says guests are contacted during the stay. It does not promise a staffed 24-hour desk. |
| P16 | Homepage platform banner | Confirm the five names may stay, and supply a SilverDoor wordmark file if that name should become a logo | Tharusha | Visible title, lede and disclaimer removed on 4 Dec 2026 at Tharusha’s request. Banner only, no heading. Image files: Airbnb (`public/platforms/airbnb.svg`, Wikimedia File:Airbnb Logo Bélo.svg, public domain, DesignStudio), Booking.com (`public/platforms/booking.svg`, File:Booking.com Logo.svg, public domain), Expedia (`public/platforms/expedia.svg`, File:Expedia Logo 2023.svg, public domain), Vrbo (`public/platforms/vrbo.svg`, File:Vrbo.svg, CC BY-SA 4.0, vectorization by Denise Neves; credit is in a screen-reader-only line). SilverDoor (`public/platforms/silverdoor.svg`, Discover ASR primary logo rearranged into a horizontal lockup: light-blue lion on the left, navy wordmark on the right, viewBox `0 926.920 1853.089 274.141`). No text wordmarks remain. Not a statement of partnership or of a live listing. |

## Photographs

| File | Use | Source | Licence |
|---|---|---|---|
| `src/assets/placeholders/living-room.jpg` | Homepage hero | https://unsplash.com/photos/1600210492486-724fe5c67fb0 | Unsplash Licence |
| `src/assets/placeholders/apartment.jpg` | Book Your Stay | https://unsplash.com/photos/1502672260266-1c1ef2d93688 | Unsplash Licence |
| `src/assets/placeholders/bedroom.jpg` | Book Your Stay hero | https://unsplash.com/photos/1522771739844-6a9f6d5f14af | Unsplash Licence |

Unsplash does not require a photographer credit. The photo pages above are the source. Swap a file, keep a similar aspect ratio (hero 4:3, bedroom 3:2), and the layout holds.

## What is deliberately absent

No testimonials, review scores, awards, occupancy rate, direct-booking percentage, property counts, or fee percentage are rendered.

**Owner-use, confirmed 4 December 2026.** Tharusha confirmed that landlords can block dates for their own use. This must not be advertised, because YourStayInn earns nothing while the owner is using the property. It is not mentioned on the public site.
