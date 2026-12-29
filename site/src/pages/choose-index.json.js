import { catalog } from '../lib/catalog.js';
import { chooseIndex } from '../lib/choose-index.js';
import { respond } from '../lib/respond.js';

export const GET = () => respond(JSON.stringify(chooseIndex(catalog())), 'application/json');
