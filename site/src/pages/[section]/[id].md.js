import { catalog } from '../../lib/catalog.js';
import { pageMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';
import { OPTIONAL_SECTIONS } from '../../lib/urls.js';

export const getStaticPaths = () => OPTIONAL_SECTIONS.flatMap((section) => catalog().sections[section].map((page) => ({ params: { section, id: page.id } })));
export const GET = ({ params }) => markdown(pageMarkdown(catalog().find(params.section, params.id), catalog()));
