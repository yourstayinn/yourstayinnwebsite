# Placeholder register

Items still needed before launch. Supplied items are marked supplied.

| ID | Location | Item needed | Owner | Status |
|---|---|---|---|---|
| P01 | Header, footer, favicon, share image | Official logo | Tharusha | **Supplied.** Square marks, 3 Dec 2026, stored unchanged in `src/assets/brand/`. On-light for white backgrounds. On-dark still used for the footer. Navy-background file used whole for the Open Graph image and the Apple touch icon. Favicons at 16px and 32px are a square crop of the building mark. Horizontal header logo supplied 4 Dec 2026 and stored cropped, with its original colours, as `src/assets/brand/logo-horizontal.png`. Header only. Do not recolour or redraw the mark. |
| P02 | Home hero | Photograph of a managed property or a real local scene | Tharusha | Stock placeholder. Unsplash photo `1600210492486-724fe5c67fb0`, [Unsplash Licence](https://unsplash.com/license). Not a YourStayInn property. |
| P03 | About | Founder photo and biography | Tharusha | Name only (Tharusha Wanigatunge). Monogram placeholder. No invented career history. |
| P04 | Footer and legal | Company number, registered office, VAT status | Tharusha | Missing. Empty fields are omitted on the public site. |
| P05 | Trust | Real reviews, with permission | Tharusha | Homepage has five labelled placeholder slots in a carousel. No names, quotes, ratings or stars. `showTestimonials` stays false until real reviews are supplied with permission. |
| P06 | Trust | A real, dated case study | Tharusha | Not on the site. |
| P07 | Stats | Occupancy and direct-booking share, from YourStayInn’s own records | Tharusha | Hidden. `showStats` is false. Values in settings are empty. |
| P08 | Fees | Fee percentage, VAT treatment, onboarding cost, minimum term | Tharusha | Hidden. `showFees` is false. The settings file holds `managementFee` for a later switch. It is not rendered. |
| P09 | Services | The actual list behind “20+ platforms” | Tharusha | Homepage shows Airbnb, Booking.com, Vrbo, Expedia and SilverDoor as text wordmarks only, pending approval. Not partnerships and not confirmed live listings. Official logo files were not used. |
| P10 | Location pages | Local photographs for Milton Keynes, Bedford and Northampton | Tharusha | Not used. Town pages are text so a stock skyline is not presented as the town. |
| P11 | How it works and forecast | Go-live timeframe and forecast turnaround | Tharusha | Not stated as a number of days. Public copy says the date is agreed after the forecast. |
| P12 | Book Your Stay | Photographs of real guest-ready properties | Tharusha | Stock placeholders. Apartment: Unsplash `1502672260266-1c1ef2d93688`. Bedroom: Unsplash `1522771739844-6a9f6d5f14af`. Both [Unsplash Licence](https://unsplash.com/license). Not YourStayInn properties. |
| P13 | Footer | Social profile URLs | Tharusha | None supplied. No icons shown. |
| P14 | Privacy | ICO registration number and a solicitor’s review of the legal pages | Tharusha | Needed. The public pages do not say they are drafts. |
| P15 | Guest care | Confirm whether guest communication is staffed out of hours | Tharusha | Copy says guests are contacted during the stay. It does not promise a staffed 24-hour desk. |
| P16 | Homepage platform banner | Confirm the five names may stay, and supply a SilverDoor wordmark file if that name should become a logo | Tharusha | Visible title, lede and disclaimer removed on 4 Dec 2026 at Tharusha’s request. Banner only, no heading. Image files: Airbnb (`public/platforms/airbnb.svg`, Wikimedia File:Airbnb Logo Bélo.svg, public domain, DesignStudio), Booking.com (`public/platforms/booking.svg`, File:Booking.com Logo.svg, public domain), Expedia (`public/platforms/expedia.svg`, File:Expedia Logo 2023.svg, public domain), Vrbo (`public/platforms/vrbo.svg`, File:Vrbo.svg, CC BY-SA 4.0, vectorization by Denise Neves; credit is in a screen-reader-only line). SilverDoor (`public/platforms/silverdoor.svg`, Discover ASR primary logo rearranged into a horizontal lockup: light-blue lion on the left, navy wordmark on the right, viewBox `0 926.920 1853.089 274.141`). No text wordmarks remain. Not a statement of partnership or of a live listing. |

## Photographs

| File | Use | Source | Licence |
|---|---|---|---|
| `src/assets/placeholders/living-room.jpg` | Homepage hero | https://unsplash.com/photos/1600210492486-724fe5c67fb0 | Unsplash Licence |
| `src/assets/placeholders/apartment.jpg` | Book Your Stay | https://unsplash.com/photos/1502672260266-1c1ef2d93688 | Unsplash Licence |
| `src/assets/placeholders/bedroom.jpg` | Book Your Stay | https://unsplash.com/photos/1522771739844-6a9f6d5f14af | Unsplash Licence |

Unsplash does not require a photographer credit. The photo pages above are the source. Swap a file, keep a similar aspect ratio (hero 4:3, bedroom 3:2), and the layout holds.

## What is deliberately absent

No testimonials, review scores, awards, occupancy rate, direct-booking percentage, property counts, or fee percentage are rendered.

**Owner-use, confirmed 4 December 2026.** Tharusha confirmed that landlords can block dates for their own use. This must not be advertised, because YourStayInn earns nothing while the owner is using the property. It is not mentioned on the public site.
