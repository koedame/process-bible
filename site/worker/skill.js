import { loadSkill, loadSkillFile } from './assets.js';

const rootOf = (name) => `skill://${name}/`;
const mainUri = (name) => `${rootOf(name)}SKILL.md`;

export async function skillEntry(env) {
  const { name, frontmatter, files } = await loadSkill(env);
  return {
    uri: mainUri(name),
    frontmatter,
    resources: files.map(({ path, digest, size }) => ({ uri: rootOf(name) + path, digest, size })),
  };
}

export async function listedResources(env) {
  const { name, frontmatter, files } = await loadSkill(env);
  const { size, mimeType } = files.find((file) => file.path === 'SKILL.md');
  return [{ uri: mainUri(name), name, description: frontmatter.description, mimeType, size }];
}

export async function resourceTemplates(env) {
  const { name } = await loadSkill(env);
  return [
    {
      uriTemplate: `${rootOf(name)}{+path}`,
      name: `${name}-files`,
      description: `The files of the ${name} skill, at the paths its SKILL.md names.`,
    },
  ];
}

export async function readResource(env, uri) {
  const { name, files } = await loadSkill(env);
  const file = files.find(({ path }) => rootOf(name) + path === uri);
  if (!file) return null;
  return { uri, mimeType: file.mimeType, text: await loadSkillFile(env, file.path) };
}
