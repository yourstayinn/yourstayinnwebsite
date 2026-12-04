import settings from '../content/settings/site.json';

export const site = settings;

export function telHref(): string {
  return `tel:${site.phoneTel}`;
}

export function mailHref(): string {
  return `mailto:${site.email}`;
}

export function whatsappHref(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappE164}?text=${encodeURIComponent(message)}`;
}

export function isPreviewContext(): boolean {
  const context = process.env.CONTEXT;
  return context === 'deploy-preview' || context === 'branch-deploy';
}

export const includedServices = [
  {
    title: 'Pricing and revenue management',
    text: 'Nightly rates reviewed against local demand, events and the time of year.',
  },
  {
    title: 'Listings and photography',
    text: 'A listing written for guests, with photographs that show the property clearly.',
  },
  {
    title: 'Platforms and direct bookings',
    text: 'Distribution across booking platforms, plus enquiries that come straight to us.',
  },
  {
    title: 'Guest care',
    text: 'Vetting before arrival, and guest communication while the stay is underway.',
  },
  {
    title: 'Cleaning and linen',
    text: 'A professional clean and fresh linen between stays, checked before the next guest.',
  },
  {
    title: 'Maintenance coordination',
    text: 'We arrange repairs and keep you informed. You do not field the calls yourself.',
  },
  {
    title: 'Compliance support',
    text: 'We flag the consents and safety steps a short let usually needs. This is not legal advice.',
  },
  {
    title: 'Monthly statements and payouts',
    text: 'One clear statement each month, and your payout with it.',
  },
] as const;

export const steps = [
  {
    n: '1',
    title: 'Request your free forecast',
    text: 'Tell us about the property. There is no instant figure and no obligation.',
  },
  {
    n: '2',
    title: 'Review your numbers and agreement',
    text: 'We talk through the forecast and the written terms before you decide.',
  },
  {
    n: '3',
    title: 'We prepare and launch the listing',
    text: 'Photography, presentation and go-live, on a date we agree with you.',
  },
  {
    n: '4',
    title: 'You receive monthly payouts',
    text: 'We run the stays. You receive one statement and your payout each month.',
  },
] as const;

export const areas = [
  {
    slug: 'milton-keynes',
    town: 'Milton Keynes',
    county: 'Buckinghamshire',
    summary: 'Houses and flats across the city, for landlords who want the day-to-day taken off their hands.',
  },
  {
    slug: 'bedford',
    town: 'Bedford',
    county: 'Bedfordshire',
    summary: 'A county town with London rail links, a hospital, and contractor demand nearby.',
  },
  {
    slug: 'northampton',
    town: 'Northampton',
    county: 'Northamptonshire',
    summary: 'A logistics and university town on the M1, with event demand from the wider county.',
  },
] as const;
