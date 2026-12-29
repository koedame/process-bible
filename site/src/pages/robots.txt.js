import { plain } from '../lib/respond.js';
import { absolute } from '../lib/urls.js';

export const GET = () => plain(['User-agent: *', 'Content-Signal: search=yes, ai-input=yes, ai-train=no', 'Allow: /', '', `Sitemap: ${absolute('/sitemap.xml')}`, ''].join('\n'));
