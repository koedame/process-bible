import assert from 'node:assert/strict';
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { assertFinding, build, check, edit, validBundle, write } from './helpers.js';
import { carry, delayArc, figure, handoff, line, returnArc, STYLE, styleWithin, text } from '../lib/draw.js';
import { figureProblems } from '../lib/figures.js';

const page = 'processes/kanban-method.md';
const at = 'en/processes/kanban-method.md';
const good = figure({ title: 'T', shows: ['time'], height: 1, body: [] });

test('when a process page has no figure, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '![A board where each column has a limit on its cards](kanban-method.svg)\n\n', '');
  const findings = check(dir);
  assertFinding(findings, 'no-figure', { path: at, message: /add a figure under "## At a glance"/ });
  assertFinding(findings, 'unused-figure', { path: 'en/processes/kanban-method.svg', message: /no page shows/ });
});

test('when the figure file is missing, it is reported', () => {
  const dir = validBundle();
  rmSync(join(dir, 'en/processes/kanban-method.svg'));
  assertFinding(check(dir), 'missing-figure', { path: at, message: /kanban-method\.svg/ });
});

test('when the figure has no useful alt text, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '![A board where each column has a limit on its cards]', '![Board]');
  assertFinding(check(dir), 'no-alt-text', { path: at, message: /alt text/ });
});

test('when the figure is not said again in words, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'Each column of the board holds only a set number of cards, so a new card waits until one leaves.\n\n', '');
  assertFinding(check(dir), 'figure-not-restated', { path: at, message: /paragraph/ });
});

test('when a figure is named after another page, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, '(kanban-method.svg)', '(../processes/board.svg)');
  assertFinding(check(dir), 'bad-figure-name', { path: at, message: /kanban-method\.svg/ });
});

const labelled = (y) => figure({ title: 'T', shows: ['time'], height: 100, body: [text(20, y, 'a label'), line(0, 50, 200, 50, 'work')] });

test('when a line runs through a label, it is reported with the label', () => {
  assert.deepEqual(figureProblems(labelled(54)), ['a line runs through the label "a label"; move the label.']);
});

test('when a label sits clear of a line, it passes', () => {
  assert.deepEqual(figureProblems(labelled(40)), []);
  assert.deepEqual(figureProblems(labelled(68)), []);
});

test('when a curve runs through a label, it is reported', () => {
  const curve = figure({ title: 'T', shows: ['time'], height: 100, body: [text(80, 32, 'a label'), ...delayArc(20, 180, 60, 30)] });
  assert.equal(figureProblems(curve).length, 1);
});

const placed = (x, anchor) => figure({ title: 'T', shows: ['time'], height: 100, body: [text(x, 40, 'a label', { anchor })] });

for (const [name, x, anchor] of [
  ['past the right edge', 680, 'start'],
  ['past the left edge', 20, 'end'],
  ['past an edge from its middle', 710, 'middle'],
]) {
  test(`when a label runs ${name}, it is reported with the label`, () => {
    assert.deepEqual(figureProblems(placed(x, anchor)), ['the label "a label" runs past the edge of the figure; move it inward or break the line.']);
  });
}

for (const [name, y] of [['below the bottom edge', 97], ['above the top edge', 12]]) {
  test(`when a label reaches ${name}, it is reported with the label`, () => {
    const markup = figure({ title: 'T', shows: ['time'], height: 100, body: [text(80, y, 'a label')] });
    assert.deepEqual(figureProblems(markup), ['the label "a label" runs past the edge of the figure; move it inward or break the line.']);
  });
}

test('when a label ends inside the figure, it passes', () => {
  assert.deepEqual(figureProblems(placed(670, 'start')), []);
});

test('when an SVG is drawn with the shared parts and declares what it shows, it passes', () => {
  assert.deepEqual(figureProblems(good), []);
});

for (const [name, svg, message] of [
  ['has no title', good.replace('<title>T</title>', ''), /<title>/],
  ['has no viewBox', good.replace(' viewBox="0 0 720 1"', ''), /viewBox/],
  ['does not declare what it shows', good.replace(' data-pb-shows="time"', ''), /add data-pb-shows/],
  ['declares something outside the vocabulary', good.replace('data-pb-shows="time"', 'data-pb-shows="time boxes"'), /has "boxes"/],
  ['changes the shared style', good.replace('#0969da', '#ff00ff'), /<style> of tools\/lib\/draw\.js/],
  ['adds a style of its own', good.replace('</svg>', '<style>.work { stroke: red; }</style></svg>'), /<style> of tools\/lib\/draw\.js/],
  ['colors an element directly', good.replace('</svg>', '<rect fill="#ff0000"/></svg>'), /remove fill, stroke/],
  ['runs a script', good.replace('</svg>', '<script>1</script></svg>'), /scripts/],
  ['loads another site', good.replace('</svg>', '<image href="https://example.org/a.png"/></svg>'), /other files and sites/],
  ['is not closed properly', good.replace('</title>', ''), /well-formed/],
]) {
  test(`when an SVG ${name}, it is reported`, () => {
    assert.ok(figureProblems(svg).some((p) => message.test(p)), figureProblems(svg).join('\n'));
  });
}

test('when a page shows a broken SVG, the finding names the SVG file', () => {
  const dir = validBundle();
  write(dir, 'processes/kanban-method.svg', '<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  assertFinding(check(dir), 'bad-figure', { path: 'en/processes/kanban-method.svg', message: /viewBox/ });
});

const timed = (shows, ...body) => figureProblems(figure({ title: 'T', shows, height: 200, body }));

test('when an arrow points into the past on a time axis, it is reported', () => {
  for (const arrow of [delayArc(180, 20, 100, 30), handoff(180, 100, 20, 140)]) {
    assert.match(timed(['time'], ...arrow).join('\n'), /points into the past/);
  }
});

test('when an arrow shows work going back to be done again, it passes', () => {
  assert.deepEqual(timed(['time'], ...returnArc(180, 20, 100, 30), ...returnArc(180, 20, 100, -30, { optional: true })), []);
});

test('when arrows run forward or straight down on a time axis, they pass', () => {
  assert.deepEqual(timed(['time'], ...delayArc(20, 180, 100, 30), ...carry([60, 90], 180, 150, 30), ...handoff(20, 20, 20, 60)), []);
});

test('when a figure has no time axis, an arrow may point left', () => {
  assert.deepEqual(timed(['handoff'], ...handoff(180, 100, 20, 140)), []);
});

const dated = (year) => figure({ title: 'T', shows: ['time'], height: 100, body: [text(20, 68, `since ${year}`), line(0, 50, 200, 50, 'work')] });
const yearFindings = (dir) => check(dir).filter((finding) => finding.code === 'figure-year-not-on-page');

test('when a figure draws a year the page does not state, it is reported with the year', () => {
  const dir = validBundle();
  write(dir, 'processes/kanban-method.svg', dated(1998));
  assertFinding(check(dir), 'figure-year-not-on-page', { path: 'en/processes/kanban-method.svg', message: /draws 1998/ });
});

test('when a figure draws a year the page states, it passes', () => {
  const dir = validBundle();
  write(dir, 'processes/kanban-method.svg', dated(2010));
  assert.deepEqual(yearFindings(dir), []);
});

test('when the only place a page has the year is the day a source was read, it is reported', () => {
  const dir = validBundle();
  edit(dir, page, 'accessed: 2026-12-26', 'accessed: 2031-12-26');
  build(dir);
  write(dir, 'processes/kanban-method.svg', dated(2031));
  assert.equal(yearFindings(dir).length, 1);
});

for (const mark of ['black dot', 'black bar', 'white line', 'black boxes', 'white band']) {
  test(`when a figure names a mark as "${mark}", it is reported`, () => {
    const svg = figure({ title: 'A mark', shows: ['gate'], height: 60, body: [text(20, 30, `The ${mark} is the test.`)] });
    assert.ok(figureProblems(svg).some((p) => /dark mode/.test(p)));
  });
}

test('when a figure speaks of black box testing, it passes', () => {
  const svg = figure({ title: 'Testing', shows: ['gate'], height: 60, body: [text(20, 30, 'Black box tests come last.')] });
  assert.deepEqual(figureProblems(svg), []);
});

test('when the shared style is narrowed to figures in a page, every selector is narrowed and no declaration changes', () => {
  const rules = (css) => [...css.matchAll(/([^{};]+)\{([^{}]+)\}/g)].map(([, selectors, declarations]) => ({ selectors: selectors.trim().split(', '), declarations }));
  const [shared, narrowed] = [STYLE.replace(/<\/?style>/g, ''), styleWithin('.diagram > svg')].map(rules);
  assert.ok(shared.length > 50);
  assert.deepEqual(narrowed, shared.map(({ selectors, declarations }) => ({ selectors: selectors.map((each) => `.diagram > svg ${each}`), declarations })));
  assert.equal(styleWithin('.diagram > svg').match(/@media/g).length, 1);
});

for (const [name, added] of [
  ['a processing instruction', '<?x ><meta http-equiv="refresh" content="0;url=https://example.org/"?>'],
  ['a comment', '<!--><meta http-equiv="refresh" content="0;url=https://example.org/"><!-- -->'],
  ['a CDATA section', '<![CDATA[><meta http-equiv="refresh" content="0;url=https://example.org/">]]>'],
  ['an HTML element', '<meta http-equiv="refresh" content="0"/>'],
  ['a tag inside an attribute', `<rect class="<title>"/><rect class='</title>"/></svg><meta http-equiv="refresh" content="0">'/>`],
]) {
  test(`when a figure has ${name} that a page would read as HTML, it is reported`, () => {
    const drawn = figure({ title: 'A line', shows: ['time'], height: 60, body: [line(20, 30, 200, 30, 'work')] });
    assert.deepEqual(figureProblems(drawn), []);
    const found = figureProblems(drawn.replace('</svg>', `${added}</svg>`));
    assert.equal(found.length, 1);
    assert.match(found[0], /^remove (?:comments|<meta>)|not well-formed/);
  });
}
