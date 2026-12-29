import { catalog } from '../../lib/catalog.js';
import { pageMarkdown } from '../../lib/markdown-pages.js';
import { markdown } from '../../lib/respond.js';
import { ownGuides } from '../../lib/routes.js';

export const getStaticPaths = () => ownGuides(catalog()).map((page) => ({ params: { id: page.id } }));
export const GET = ({ params }) => markdown(pageMarkdown(catalog().find('guides', params.id), catalog()));
