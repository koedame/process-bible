import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertFinding, build, check, edit, read, validBundle, write } from './helpers.js';

const page = 'processes/kanban-method.md';
const at = 'en/processes/kanban-method.md';
const FIGURE = 'processes/kanban-method.svg';
const CLAIM = 'Teams always fail this way.';

const addToStrengths = (dir, markdown) => edit(dir, page, '## How it goes wrong', `${markdown}\n\n## How it goes wrong`);
const rebuilt = (markdown) => {
  const dir = validBundle();
  addToStrengths(dir, markdown);
  build(dir);
  return dir;
};

for (const [name, sample] of [
  ['a code block', '```\n## Sources\n```'],
  ['a comment', '<!--\n## Sources\n-->'],
]) {
  test(`when "## Sources" appears inside ${name}, rebuilding keeps the text after it`, () => {
    const dir = rebuilt(sample);
    assert.match(read(dir, page), /## How to adopt it\n\nDraw the steps/);
    assert.deepEqual(check(dir), []);
  });
}

test('when someone writes under Sources by hand, it is reported and rebuilding keeps it', () => {
  const dir = validBundle();
  write(dir, page, `${read(dir, page)}\nA seamless note <b>by hand</b>.\n`);
  build(dir);
  assert.match(read(dir, page), /A seamless note/);
  assertFinding(check(dir), 'handwritten-source', { path: at, message: /x-pb-sources/ });
});

test('when a page without sources writes under Sources, it is reported', () => {
  const dir = validBundle();
  write(dir, 'guides/intro.md', '---\ntype: Guide\ntitle: Intro\ndescription: How to read the pages.\nx-pb-reviewed: 2026-12-26\n---\nRead the problem first.\n\n## Sources\n\nA seamless tapestry [bad](nope.md).\n');
  build(dir);
  assertFinding(check(dir), 'handwritten-source', { path: 'en/guides/intro.md', message: /only build-index/ });
});

test('when a line starts with a triple backtick span, the rest of the page is still checked', () => {
  const dir = rebuilt('``` wip ``` is the label.[^guide]\n\nA seamless [x](nope.md).[^guide]');
  assertFinding(check(dir), 'ornament-word', { path: at, message: /seamless/ });
  assertFinding(check(dir), 'broken-link', { path: at, message: /nope\.md/ });
  assert.ok(!check(dir).some((f) => f.code === 'missing-section'));
});

test('when the only source mark is inside a comment, the claim is reported', () => {
  const dir = rebuilt(`${CLAIM} <!-- [^guide] -->`);
  assertFinding(check(dir), 'no-evidence', { path: at, message: /paragraph/ });
});

test('when text follows a comment on the same line, it is reported', () => {
  const dir = rebuilt(`<!-- note --> ${CLAIM}`);
  assertFinding(check(dir), 'raw-html', { path: at, message: /Markdown/ });
});

test('when a table has no leading bars, each row still needs evidence', () => {
  const dir = rebuilt('Claim | Note\n--- | ---\nOne[^guide] | a\nTwo | b');
  assert.equal(check(dir).filter((f) => f.code === 'no-evidence').length, 1);
});

test('when a table header uses a decorating word, it is reported', () => {
  const dir = rebuilt('| Seamless situation | Effect |\n|---|---|\n| One[^guide] | fits |');
  assertFinding(check(dir), 'ornament-word', { path: at, message: /Seamless/ });
});

test('when cells of one table row each hold a dash for "none", they pass', () => {
  const dir = rebuilt('| Case | A | B |\n|---|---|---|\n| One[^guide] | — | — |');
  assert.deepEqual(check(dir), []);
});

test('when a stock phrasing uses a curly apostrophe, it is reported', () => {
  const dir = rebuilt('**Our reading:** In today’s teams work arrives fast.');
  assertFinding(check(dir), 'stock-phrase', { path: at, message: /In today/ });
});

test('when a link is written in reference style, its target is still checked', () => {
  const dir = rebuilt('See [the page][other].[^guide]\n\n[other]: missing.md');
  assertFinding(check(dir), 'broken-link', { path: at, message: /missing\.md/ });
});

for (const [name, markdown] of [
  ['a wrapped line starting with a year', '**Our reading:** the name stuck in\n2010. It stayed.'],
  ['a thematic break', '---'],
  ['a second paragraph of a list item', '- **Our reading:** first.\n\n  Second paragraph of the same item.'],
  ['an indented code block', '    limit = 3'],
]) {
  test(`when a judging section holds ${name}, no missing evidence is reported`, () => {
    assert.deepEqual(check(rebuilt(markdown)), []);
  });
}

for (const [name, value] of [
  ['an unquoted value starting with *', '*Kanban*'],
  ['a value that contains itself', '&a [*a]'],
]) {
  test(`when the title is ${name}, one finding is printed instead of a crash`, () => {
    const dir = validBundle();
    edit(dir, page, 'title: Kanban Method', `title: ${value}`);
    assertFinding(check(dir), 'bad-frontmatter', { path: at, message: /fix the YAML/ });
  });
}

for (const [name, from, to] of [
  ['an axis is called "constructor"', 'requirements: evolving', 'constructor: evolving'],
  ['a relation target is a mapping with "toString"', '- to: scrum', '- to: { toString: x }'],
  ['a title is a mapping with "toString"', 'title: Kanban Method', 'title: { toString: x }'],
]) {
  test(`when ${name}, a bad value is reported instead of a crash`, () => {
    const dir = validBundle();
    edit(dir, page, from, to);
    build(dir);
    assert.ok(check(dir).some((f) => f.code === 'bad-value' && f.path === at));
  });
}

test('when the title uses a decorating word, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'title: Kanban Method', 'title: A Seamless Method');
  assertFinding(check(dir), 'ornament-word', { path: at, message: /^title: "Seamless"/ });
});

test('when a figure has a bare "&", it is reported as not well-formed', () => {
  const dir = validBundle();
  edit(dir, FIGURE, '<title>Work moving', '<title>R&D work moving');
  assertFinding(check(dir), 'bad-figure', { path: `en/${FIGURE}`, message: /well-formed/ });
});

test('when the text of a figure looks like an event handler, it passes', () => {
  const dir = validBundle();
  edit(dir, FIGURE, '</svg>', '<text>where one = 1, see url(a.b)</text></svg>');
  assert.deepEqual(check(dir), []);
});

test('when a page starts with a byte order mark and uses CRLF line ends, it passes', () => {
  const dir = validBundle();
  write(dir, page, `\uFEFF${read(dir, page).replaceAll('\n', '\r\n')}`);
  assert.deepEqual(check(dir), []);
});

test('when a code block is left open at the end of a page with sources, it is reported', () => {
  const dir = validBundle();
  const text = read(dir, page);
  write(dir, page, `${text.slice(0, text.indexOf('## Sources'))}\`\`\`\n`);
  assertFinding(check(dir), 'unclosed-block', { path: at, message: /close the code block/ });
});

test('when text sits between two comments on the same line, it is reported', () => {
  const dir = rebuilt(`<!-- a --> ${CLAIM} <!-- b -->`);
  assertFinding(check(dir), 'raw-html', { path: at, message: /Markdown/ });
});

for (const [name, line] of [
  ['an empty comment written as <!-->', '<!--> <b>bold</b> <!-- -->'],
  ['a comment closed with --!>', '<!-- a --!> <b>bold</b> <!-- -->'],
]) {
  test(`when HTML follows ${name}, it is reported`, () => {
    const dir = rebuilt(line);
    assertFinding(check(dir), 'raw-html', { path: at, message: /Markdown/ });
  });
}
