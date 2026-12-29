import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const LOADED_FROM_ROOT = new Set(['.lsp.json', '.mcp.json', 'agents', 'bin', 'commands', 'hooks', 'monitors', 'output-styles', 'settings.json', 'themes', 'workflows']);
const PLUGIN_KEYS = new Set(['name', 'displayName', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords']);
const ENTRY_KEYS = new Set([...PLUGIN_KEYS, 'source', 'category', 'tags']);

const PLUGIN = '.claude-plugin/plugin.json';
const MARKETPLACE = '.claude-plugin/marketplace.json';

const extraKeys = (path, object, allowed, where = '') =>
  Object.keys(object)
    .filter((key) => !allowed.has(key))
    .map((key) => ({ path, message: `${where}"${key}" can make the plugin ship more than the skill; remove it` }));

function manifest(repoDir, rel, findings) {
  if (!existsSync(join(repoDir, rel))) return {};
  try {
    return JSON.parse(readFileSync(join(repoDir, rel), 'utf8'));
  } catch (error) {
    findings.push({ path: rel, message: `is not valid JSON: ${error.message}` });
    return {};
  }
}

export function pluginProblems(repoDir, skillName) {
  const findings = [];
  const ship = 'Claude Code would load it for everyone who installs the plugin, whose source is the root of the repository; remove it';
  for (const { name } of readdirSync(repoDir, { withFileTypes: true })) {
    if (LOADED_FROM_ROOT.has(name.toLowerCase())) findings.push({ path: name, message: ship });
  }
  const skills = join(repoDir, 'skills');
  for (const entry of existsSync(skills) ? readdirSync(skills, { withFileTypes: true }) : []) {
    if (!entry.isFile() && entry.name !== skillName) findings.push({ path: `skills/${entry.name}`, message: ship });
  }
  findings.push(...extraKeys(PLUGIN, manifest(repoDir, PLUGIN, findings), PLUGIN_KEYS));
  for (const [i, entry] of (manifest(repoDir, MARKETPLACE, findings).plugins ?? []).entries()) {
    findings.push(...extraKeys(MARKETPLACE, entry, ENTRY_KEYS, `plugins[${i}]: `));
    if (entry.source !== './') findings.push({ path: MARKETPLACE, message: `plugins[${i}]: "source" must be "./", the directory this check covers` });
  }
  return findings;
}
