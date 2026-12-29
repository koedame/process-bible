import { catalog } from '../lib/catalog.js';
import { respond } from '../lib/respond.js';
import { namesWithoutPage, pageList } from '../lib/routes.js';

export const GET = () => {
  const data = catalog();
  return respond(
    JSON.stringify(
      [...pageList(data), ...namesWithoutPage(data)].map(({ path, title, description, kind, aliases, symptoms }) => ({ t: title, u: path, k: kind, d: description, a: aliases, s: symptoms })),
    ),
    'application/json',
  );
};
