import { catalog } from '../../lib/catalog.js';
import { mapMarkdown } from '../../lib/map/markdown.js';
import { figures } from '../../lib/map/index.js';
import { markdown } from '../../lib/respond.js';

export const GET = () => markdown(mapMarkdown(figures(), catalog()));
