import { join } from 'node:path';
import { catalog } from '../../lib/catalog.js';
import { indexMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';
import { readText } from '../../../../tools/lib/load.js';

export const GET = () => markdown(indexMarkdown('processes', readText(join(catalog().root, 'processes', 'index.md')), catalog()));
