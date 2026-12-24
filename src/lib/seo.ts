import { site } from './site';

export function canonicalUrl(pathname: string): string {
  return new URL(pathname, site.siteUrl).toString();
}

export function organizationNode() {
  const sameAs = [site.socials.instagram, site.socials.facebook, site.socials.linkedin]
    .map((url) => url.trim())
    .filter(Boolean);
  return {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${site.siteUrl}/#organization`,
    name: site.businessName,
    legalName: site.legalName,
    url: site.siteUrl,
    telephone: site.phoneTel,
    email: site.email,
    description: site.entityStatement,
    logo: `${site.siteUrl}${site.logo.onLight}`,
    image: `${site.siteUrl}/og-default.png`,
    areaServed: site.serviceAreas.map((name) => ({ '@type': 'City', name })),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function breadcrumbNode(items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.href),
    })),
  };
}

export function serviceNode(name: string, serviceType: string, pathname: string) {
  return {
    '@type': 'Service',
    name,
    serviceType,
    url: canonicalUrl(pathname),
    provider: { '@id': `${site.siteUrl}/#organization` },
    areaServed: site.serviceAreas.map((area) => ({ '@type': 'City', name: area })),
  };
}

export function faqNode(items: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function articleNode(entry: {
  title: string;
  description: string;
  pathname: string;
  published: string;
  modified: string;
}) {
  return {
    '@type': 'Article',
    headline: entry.title,
    description: entry.description,
    datePublished: entry.published,
    dateModified: entry.modified,
    author: { '@type': 'Organization', name: site.businessName, url: site.siteUrl },
    publisher: { '@id': `${site.siteUrl}/#organization` },
    mainEntityOfPage: canonicalUrl(entry.pathname),
  };
}

export function jsonLdScript(nodes: unknown[]): string {
  const payload = {
    '@context': 'https://schema.org',
    '@graph': nodes,
  };
  return JSON.stringify(payload).replace(/</g, '\\u003c');
}
