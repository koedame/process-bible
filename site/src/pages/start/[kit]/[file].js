import { catalog } from '../../../lib/catalog.js';
import { plain } from '../../../lib/respond.js';

export const getStaticPaths = () =>
  [...catalog().templates.keys()].map((rel) => {
    const [, kit, file] = rel.split('/');
    return { params: { kit, file } };
  });
export const GET = ({ params }) => plain(catalog().templateText.get(`start/${params.kit}/${params.file}`));
