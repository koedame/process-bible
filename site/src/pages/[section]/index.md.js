import { join } from 'node:path';
import { catalog } from '../../lib/catalog.js';
import { indexMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';
import { OPTIONAL_SECTIONS } from '../../lib/urls.js';
import { readText } from '../../../../tools/lib/load.js';

export const getStaticPaths = () => OPTIONAL_SECTIONS.filter((section) => catalog().sections[section].length).map((section) => ({ params: { section } }));
export const GET = ({ params }) => markdown(indexMarkdown(params.section, readText(join(catalog().root, params.section, 'index.md')), catalog()));
