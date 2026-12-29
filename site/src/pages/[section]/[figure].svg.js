import { join } from 'node:path';
import { catalog } from '../../lib/catalog.js';
import { respond } from '../../lib/respond.js';
import { readText } from '../../../../tools/lib/load.js';

export const getStaticPaths = () =>
  [...catalog().figures].map((rel) => {
    const [section, file] = rel.split('/');
    return { params: { section, figure: file.replace(/\.svg$/, '') } };
  });
export const GET = ({ params }) => respond(readText(join(catalog().root, params.section, `${params.figure}.svg`)), 'image/svg+xml');
