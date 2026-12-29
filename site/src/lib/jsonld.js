import { absolute, SITE_NAME } from './urls.js';

const LICENSE = 'https://creativecommons.org/licenses/by/4.0/';

export const websiteData = (description) => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE_NAME, url: absolute('/'), description, license: LICENSE, inLanguage: 'en' });

export const pageData = ({ title, description, path, modified, trail }) => [
  {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: absolute(path),
    ...(modified ? { dateModified: modified } : {}),
    license: LICENSE,
    inLanguage: 'en',
    isPartOf: { '@type': 'WebSite', name: SITE_NAME, url: absolute('/') },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [...trail, [title, path]].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absolute(href) })),
  },
];

export const longDate = (iso) => new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
