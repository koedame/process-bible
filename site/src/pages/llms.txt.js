import { catalog } from '../lib/catalog.js';
import { llmsText } from '../lib/markdown-pages.js';
import { plain } from '../lib/respond.js';

export const GET = () => plain(llmsText(catalog()));
