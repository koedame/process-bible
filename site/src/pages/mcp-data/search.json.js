import { catalog } from '../../lib/catalog.js';
import { mcpSearch } from '../../lib/mcp-data.js';
import { respond } from '../../lib/respond.js';

export const GET = () => respond(JSON.stringify(mcpSearch(catalog())), 'application/json');
