import { catalog } from '../../lib/catalog.js';
import { aiMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';

export const GET = () => markdown(aiMarkdown(catalog()));
