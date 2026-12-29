import { respond } from '../../lib/respond.js';
import { skillIndex } from '../../lib/skill.js';

export const GET = () => respond(JSON.stringify(skillIndex()), 'application/json');
