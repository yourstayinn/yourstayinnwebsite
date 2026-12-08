// Editable copy lives in JSON files under src/content/pages and src/content/shared.
// The content editor (/admin/) writes these files. Link destinations, form field
// names and Netlify form names stay in the .astro files, so editing copy cannot
// break navigation or form handling.
import home from '../content/pages/home.json';
import services from '../content/pages/services.json';
import stay from '../content/pages/stay.json';
import about from '../content/pages/about.json';
import contact from '../content/pages/contact.json';
import forecast from '../content/pages/forecast.json';
import faqsPage from '../content/pages/faqs.json';
import guidesPage from '../content/pages/guides.json';
import notFound from '../content/pages/not-found.json';
import thankYou from '../content/pages/thank-you.json';
import header from '../content/shared/header.json';
import footer from '../content/shared/footer.json';
import forecastBox from '../content/shared/forecast-box.json';
import ctaBand from '../content/shared/cta-band.json';
import guestReviews from '../content/shared/guest-reviews.json';

export const pages = { home, services, stay, about, contact, forecast, faqsPage, guidesPage, notFound, thankYou };
export const shared = { header, footer, forecastBox, ctaBand, guestReviews };

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Text with one fixed link. The editor marks the linked words with [square brackets];
 * the destination is set in code. Without brackets the text renders without a link.
 */
export function linked(text: string, href: string): string {
  return escapeHtml(text).replace(/\[([^\]]+)\]/, (_, words: string) => `<a href="${escapeHtml(href)}">${words}</a>`);
}

/** The same [square bracket] convention, split into parts for templates that render the link themselves. */
export function splitLink(text: string) {
  const match = /^(.*?)\[([^\]]+)\](.*)$/s.exec(text);
  return match ? { before: match[1], link: match[2], after: match[3] } : { before: text, link: '', after: '' };
}

/** Pairs fixed submitted values with editable labels, by position. */
export function options(values: readonly string[], labels: readonly string[]) {
  return values.map((value, index) => ({ value, label: labels[index] ?? value }));
}
