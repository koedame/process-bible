import { catalog } from '../../lib/catalog.js';
import { chooseMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';

export const GET = () => markdown(chooseMarkdown(catalog()));
