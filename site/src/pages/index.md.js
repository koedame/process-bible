import { catalog } from '../lib/catalog.js';
import { homeMarkdown } from '../lib/markdown-pages.js';
import { markdown } from '../lib/respond.js';

export const GET = () => markdown(homeMarkdown(catalog()));
