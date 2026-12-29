import { skillZip } from '../../lib/skill.js';

export const GET = () => new Response(skillZip(), { headers: { 'Content-Type': 'application/zip' } });
