import { STYLE } from './draw.js';
import { FIGURE_SHOWS } from './schema.js';

export const YEARS = /\b(?:19|20)\d\d\b/g;
const vocabulary = FIGURE_SHOWS.join(', ');

const ESTIMATED_EM_PER_CHARACTER = 0.5;
const INSET = 2;
const ASCENT_EM = 0.95;
const DESCENT_EM = 0.25;
const SAMPLES = 120;

function labelBoxes(markup) {
  return [...markup.matchAll(/<text\b([^>]*)>([^<]*)<\/text>/g)].map(([, attrs, content]) => {
    const value = (name) => new RegExp(`\\s${name}="([^"]*)"`).exec(attrs)?.[1];
    const size = (value('class') ?? '').split(' ').includes('note') ? 13 : 14;
    const label = content.replace(/&(?:amp|lt|gt|quot|apos|#\w+);/g, '_');
    const width = label.length * size * ESTIMATED_EM_PER_CHARACTER;
    const anchor = value('text-anchor');
    const x = Number(value('x')) - (anchor === 'end' ? width : anchor === 'middle' ? width / 2 : 0);
    const y = Number(value('y'));
    return { label: content, size, baseline: y, left: x + INSET, right: x + width - INSET, top: y - size * 0.72 + INSET, bottom: y + size * 0.2 - INSET };
  });
}

function pathPoints(d) {
  const points = [];
  let at = [0, 0];
  const lineTo = (end) => {
    for (let i = 0; i <= SAMPLES; i += 1) points.push([0, 1].map((k) => at[k] + ((end[k] - at[k]) * i) / SAMPLES));
    at = end;
  };
  for (const [, command, rest] of d.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const v = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (command === 'M') {
      at = [v[0], v[1]];
      for (let i = 2; i + 1 < v.length; i += 2) lineTo([v[i], v[i + 1]]);
    } else if (command === 'L') {
      for (let i = 0; i + 1 < v.length; i += 2) lineTo([v[i], v[i + 1]]);
    } else if (command === 'H') {
      for (const x of v) lineTo([x, at[1]]);
    } else if (command === 'V') {
      for (const y of v) lineTo([at[0], y]);
    } else if (command === 'C') {
      for (let i = 0; i + 5 < v.length; i += 6) {
        const curve = [at, [v[i], v[i + 1]], [v[i + 2], v[i + 3]], [v[i + 4], v[i + 5]]];
        for (let s = 0; s <= SAMPLES; s += 1) {
          const t = s / SAMPLES;
          const weights = [(1 - t) ** 3, 3 * t * (1 - t) ** 2, 3 * t ** 2 * (1 - t), t ** 3];
          points.push([0, 1].map((k) => weights.reduce((sum, w, j) => sum + w * curve[j][k], 0)));
        }
        at = curve[3];
      }
    }
  }
  return points;
}

function crossedLabels(markup) {
  const points = [...markup.matchAll(/<path\b[^>]*\sd="([^"]*)"/g)].flatMap(([, d]) => pathPoints(d));
  return labelBoxes(markup)
    .filter((box) => points.some(([x, y]) => x > box.left && x < box.right && y > box.top && y < box.bottom))
    .map((box) => box.label);
}

function labelsPastTheEdge(markup) {
  const [, width, height] = (/<svg\b[^>]*\sviewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(markup) ?? []).map(Number);
  return labelBoxes(markup)
    .filter((box) => box.left - INSET < 0 || box.right + INSET > width || box.baseline - box.size * ASCENT_EM < 0 || box.baseline + box.size * DESCENT_EM > height)
    .map((box) => box.label);
}

const BACKWARD = -0.2;

function arrowsIntoThePast(markup) {
  return [...markup.matchAll(/<polygon class="([^"]*)" points="([^"]*)"/g)].filter(([, classes, list]) => {
    const names = classes.split(' ');
    if (names.includes('back') || !names.some((name) => name === 'loop-head' || name === 'ink-fill')) return false;
    const [tip, ...base] = list.trim().split(/\s+/).map((pair) => pair.split(',').map(Number));
    if (base.length !== 2) return false;
    const [dx, dy] = [0, 1].map((k) => tip[k] - (base[0][k] + base[1][k]) / 2);
    return dx / Math.hypot(dx, dy) < BACKWARD;
  });
}

export function figureYears(svg) {
  const words = [...svg.matchAll(/<(?:text|tspan|title)\b[^>]*>([^<]*)/g)].map(([, inside]) => inside);
  return new Set(words.join(' ').match(YEARS));
}

export const TAGS = /<(\/)?([A-Za-z][\w:.-]*)((?:\s+[\w:.-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/)?>/g;
const ELEMENTS = ['svg', 'title', 'style', 'rect', 'path', 'circle', 'polygon', 'text'];

export function figureProblems(svg) {
  const problems = [];
  if (/<[!?]/.test(svg)) problems.push('remove comments, processing instructions, CDATA and doctypes; a figure holds only what it draws.');
  const markup = svg.replace(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>/g, '');
  const open = [];
  let roots = 0;
  let broken = markup.replace(TAGS, '').includes('<');
  const attributes = [];
  const others = new Set();
  for (const [, closing, name, attrs, selfClosing] of markup.matchAll(TAGS)) {
    attributes.push(attrs);
    if (attrs.includes('<')) broken = true;
    if (!ELEMENTS.includes(name)) others.add(name);
    if (closing) {
      if (open.pop() !== name) broken = true;
    } else {
      if (open.length === 0) roots += 1;
      if (!selfClosing) open.push(name);
    }
  }
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/.test(markup)) broken = true;
  if (broken || open.length || roots !== 1) problems.push('the file is not well-formed XML; open it in a browser and fix the first error it reports.');
  for (const name of others) problems.push(`remove <${name}>; a figure is drawn with ${ELEMENTS.join(', ')}.`);
  const root = /<svg\b[^>]*>/.exec(markup)?.[0];
  if (!root) return ['the file has no <svg> element.'];
  if (!/\sxmlns=["']http:\/\/www\.w3\.org\/2000\/svg["']/.test(root)) problems.push('add xmlns="http://www.w3.org/2000/svg" to <svg>, or it will not show as an image.');
  if (!/\sviewBox=/.test(root)) problems.push('add a viewBox to <svg> so the figure scales.');
  if (!/<title\b[^>]*>[^<]*\S[^<]*<\/title>/.test(markup)) problems.push('add a <title> naming the figure.');
  const shows = /\sdata-pb-shows=["']([^"']*)["']/.exec(root)?.[1].split(/\s+/).filter(Boolean) ?? [];
  if (!shows.length) problems.push(`add data-pb-shows to <svg>, naming what the figure makes visible: ${vocabulary}.`);
  for (const value of shows.filter((v) => !FIGURE_SHOWS.includes(v))) problems.push(`data-pb-shows has "${value}"; use ${vocabulary}.`);
  const sheets = markup.match(/<style\b[^>]*>[\s\S]*?<\/style>/g) ?? [];
  if (sheets.length !== 1 || sheets[0] !== STYLE) problems.push('use the <style> of tools/lib/draw.js unchanged, so one idea looks the same in every figure; see guides/diagram-grammar.md.');
  const attrs = attributes.join(' ');
  const styles = [...markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(([, css]) => css).join(' ');
  if (/(?:^|\s)(?:fill|stroke|color|style|stop-color)\s*=/i.test(attrs)) problems.push('remove fill, stroke, color and style attributes; give the element a class of the shared <style>.');
  if (/<script\b|<foreignObject\b/i.test(markup) || /\son[a-z]+\s*=/i.test(attrs)) problems.push('remove scripts, event handlers and foreignObject.');
  if (/(?:href\s*=\s*["']|url\(\s*["']?)(?!#|data:image\/(?:png|jpeg))[^"')\s]*[:/.]|@import/i.test(`${attrs} ${styles}`)) {
    problems.push('remove references to other files and sites; a figure stands alone.');
  }
  if (shows.includes('time') && arrowsIntoThePast(markup).length) {
    problems.push('an arrow points into the past on a time axis; draw it forward, or use returnArc when the work itself goes back to be done again.');
  }
  const themed = /\b(?:black|white) (?:dot|circle|ring|arrow|bar|line|band|box(?!(?:es)? test))(?:e?s)?\b/i.exec(markup);
  if (themed) problems.push(`"${themed[0]}" changes color in dark mode; name the mark by its shape or size.`);
  for (const label of crossedLabels(markup)) problems.push(`a line runs through the label "${label}"; move the label.`);
  for (const label of labelsPastTheEdge(markup)) problems.push(`the label "${label}" runs past the edge of the figure; move it inward or break the line.`);
  return problems;
}
