import { absolute } from '../urls.js';
import { MAP_DESCRIPTION, MAP_PATH, MAP_TITLE, mapContent } from './content.js';

const escape = (value) => value.replaceAll('|', '\\|');

export function inline(value) {
  const parts = [value].flat(Infinity);
  return parts
    .map((part, i) => {
      if (typeof part === 'string') return part;
      const comma = i && typeof parts[i - 1] !== 'string' ? ', ' : '';
      return `${comma}[${part.text}](${part.href.startsWith('/') ? absolute(part.href) : part.href})`;
    })
    .join('');
}

const row = (cells) => `| ${cells.map((cell) => escape(inline(cell))).join(' | ')} |`;
const table = ({ summary, head, rows }) => [`### ${summary}`, '', row(head), row(head.map(() => '---')), ...rows.map(row), ''];
const section = (s) => [
  `## ${s.title}`,
  '',
  s.look,
  '',
  ...s.figures.map((figure) => `- [Figure: ${figure.alt.split('. ')[0]}](${absolute(figure.src)})`),
  '',
  ...(s.note ? [inline(s.note), ''] : []),
  ...s.tables.flatMap(table),
];

export function mapMarkdown(figures, data) {
  const { before, around, after } = mapContent(figures, data);
  const ties = around.entries.flatMap((e) => [
    `### ${e.process.title}`,
    '',
    `- [Figure](${absolute(e.image.src)})`,
    ...e.groups.map((group) => `- ${group.label}: ${inline(group.others)}`),
    '',
  ]);
  return [
    `# ${MAP_TITLE}`,
    '',
    MAP_DESCRIPTION,
    '',
    `Page: ${absolute(MAP_PATH)}`,
    '',
    ...before.flatMap(section),
    `## ${around.title}`,
    '',
    around.look,
    '',
    ...ties,
    ...after.flatMap(section),
  ].join('\n');
}
