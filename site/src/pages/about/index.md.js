import { catalog } from '../../lib/catalog.js';
import { aboutMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';

export const GET = () => markdown(aboutMarkdown(catalog()));
