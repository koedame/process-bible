import { catalog } from '../../lib/catalog.js';
import { guideMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';

export const GET = () => markdown(guideMarkdown(catalog(), 'use-with-agents'));
