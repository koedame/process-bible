const ORIGIN = 'https://assets.invalid';

const parsed = new Map();

async function fetchAsset(env, path) {
  const response = await env.ASSETS.fetch(new Request(new URL(path, ORIGIN)));
  if (!response.ok) throw new Error(`static asset ${path} answered ${response.status}`);
  return response;
}

async function once(env, path, read) {
  if (!parsed.has(path)) parsed.set(path, await read(await fetchAsset(env, path)));
  return parsed.get(path);
}

const json = (response) => response.json();
const text = (response) => response.text();
const exactText = async (response) => new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(await response.arrayBuffer());

export async function loadCatalog(env) {
  const catalog = await once(env, '/mcp-data/catalog.json', json);
  if (catalog.formatVersion !== 1) throw new Error('unexpected catalog format');
  return catalog;
}

export const loadChooseIndex = (env) => once(env, '/choose-index.json', json);
export const loadSearch = (env) => once(env, '/mcp-data/search.json', json);
export const loadFile = (env, path) => once(env, path, text);
export const loadSkillFile = (env, path) => once(env, `/mcp-data/skill/${path}`, exactText);

export async function loadSkill(env) {
  const skill = await once(env, '/mcp-data/skill.json', json);
  if (skill.formatVersion !== 1) throw new Error('unexpected skill index format');
  return skill;
}
