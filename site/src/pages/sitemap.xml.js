import { catalog } from '../lib/catalog.js';
import { respond } from '../lib/respond.js';
import { pageList } from '../lib/routes.js';
import { absolute } from '../lib/urls.js';

export const GET = () => {
  const urls = pageList(catalog()).map(({ path, modified }) => `  <url><loc>${absolute(path)}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ''}</url>`);
  return respond(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, 'application/xml');
};
