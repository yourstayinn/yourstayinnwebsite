import settings from '../content/settings/site.json';
import { isPreviewBuild } from './deploy-target.mjs';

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
  return isPreviewBuild(process.env);
}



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
  {
    slug: 'luton',
    town: 'Luton',
    county: 'Bedfordshire',
    summary: 'A large town with an international airport, rail links and work-stay demand nearby.',
  },
] as const;
