import { catalog } from '../../lib/catalog.js';
import { mcpCatalog } from '../../lib/mcp-data.js';
import { respond } from '../../lib/respond.js';

export const GET = () => respond(JSON.stringify(mcpCatalog(catalog())), 'application/json');
