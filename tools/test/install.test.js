import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (rel) => readFileSync(new URL(`../../${rel}`, import.meta.url), 'utf8');
const marketplace = JSON.parse(read('.claude-plugin/marketplace.json'));
const plugin = JSON.parse(read('.claude-plugin/plugin.json'));
const [listed] = marketplace.plugins;

test('when the plugin is listed in the marketplace, both files give it the same name and description', () => {
  assert.equal(listed.name, plugin.name);
  assert.equal(listed.description, plugin.description);
});

for (const page of ['README.md', 'bundle/en/guides/use-with-agents.md']) {
  test(`when a reader follows ${page}, the commands name the marketplace and the plugin of this repository`, () => {
    const text = read(page);
    assert.ok(text.includes(`claude plugin marketplace add koedame/${marketplace.name}\nclaude plugin install ${plugin.name}@${marketplace.name}\n`));
    assert.ok(text.includes(`npx skills add koedame/${marketplace.name}\n`));
  });
}
