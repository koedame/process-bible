import { catalog } from '../../lib/catalog.js';
import { pageMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';

export const getStaticPaths = () => catalog().sections.processes.map((page) => ({ params: { id: page.id } }));
export const GET = ({ params }) => markdown(pageMarkdown(catalog().find('processes', params.id), catalog()));
