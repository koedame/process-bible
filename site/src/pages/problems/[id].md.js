import { catalog } from '../../lib/catalog.js';
import { pageMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';

export const getStaticPaths = () => catalog().sections.problems.map((page) => ({ params: { id: page.id } }));
export const GET = ({ params }) => markdown(pageMarkdown(catalog().find('problems', params.id), catalog()));
