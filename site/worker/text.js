import { clauseOf, EVIDENCE_NAMES } from '../src/lib/choose-labels.js';

export const footer = (about) =>
  `${about.name} (${about.site}), content version ${about.version}. Text and figures: ${about.license} (${about.licenseUrl}).`;

const cited = (source) => (source ? `${source.title} (${source.year}) ${source.url}` : null);

export const evidence = ({ evidence: kind, source }) => {
  const from = cited(source);
  if (kind === 'reading') return from ? `Our reading, drawing on ${from}` : 'Our reading';
  return from ? `${EVIDENCE_NAMES[kind]}: ${from}` : EVIDENCE_NAMES[kind];
};

export const sourceLines = (sources) => sources.map((s) => `- [${s.key}] ${s.author.join(', ')} (${s.year}). ${s.title}. ${s.url}`).join('\n');

export const pageList = (pages, empty) =>
  pages.length === 0
    ? empty
    : pages
        .map((p, i) => `${i + 1}. ${p.title} (${p.label}), id "${p.id}": ${p.url}\n   ${p.description}${p.snippet ? `\n   ${p.snippet}` : ''}`)
        .join('\n');

const LEADS = {
  solves: (reason, title) => `Answers "${title(reason.problem)}"`,
  'does-not-solve': (reason, title) => `Does not solve "${title(reason.problem)}"`,
  fits: (reason) => `Fits ${clauseOf(reason.when)}`,
  strains: (reason) => `Strains ${clauseOf(reason.when)}`,
};

function candidateText(candidate, answers, title) {
  const reasons = [...candidate.against, ...candidate.unsolved, ...candidate.reasons].map(
    (reason) => `- ${LEADS[reason.type](reason, title)}: ${reason.text} [${evidence(reason)}]`,
  );
  const silent = [...candidate.unlisted.map((id) => `"${title(id)}"`), ...candidate.silent.map((axis) => clauseOf({ [axis]: answers[axis] }))];
  return [
    `### ${candidate.title} (${candidate.id})`,
    `${candidate.layerName}. ${candidate.kindName}. ${candidate.url}`,
    ...reasons,
    ...(silent.length ? [`Not covered on its page: ${silent.join('; ')}.`] : []),
  ].join('\n');
}

export function recommendation(result, problemTitle) {
  const { answers, problems, candidates, near, candidateCount, nearCount, offset, unmatched, chooserUrl } = result;
  if (!problems.length && !Object.keys(answers).length) {
    return 'Nothing was chosen, so nothing is listed. Give "answers", "problems" or both. get_problem without an id lists the problem ids.';
  }
  const chosen = [
    ...problems.map((id) => `problem "${problemTitle(id)}"`),
    ...Object.entries(answers).map(([axis, value]) => clauseOf({ [axis]: value })),
  ];
  const listed = (name, shown, total) =>
    `## ${name}: ${total}${shown.length < total ? `, showing ${shown.length} from offset ${offset}` : ''}`;
  return [
    `Chosen: ${chosen.join('; ')}.`,
    'There is no score. The order is by how many of the chosen problems, then of the answers, each page supports, then by name.',
    `The same choice on the site: ${chooserUrl}`,
    ...(unmatched.length ? [`No page says anything yet about ${unmatched.map((axis) => clauseOf({ [axis]: answers[axis] })).join(' or ')}.`] : []),
    '',
    listed('Listed', candidates, candidateCount),
    ...(candidateCount === 0 ? ['No page describes a process as fitting these choices without also straining under one of them.'] : []),
    ...candidates.map((c) => candidateText(c, answers, problemTitle)),
    ...(nearCount ? ['', listed('Close, each with what speaks against it or what it does not cover', near, nearCount)] : []),
    ...near.map((c) => candidateText(c, answers, problemTitle)),
  ].join('\n');
}

const COMPARED = [
  ['What it is', (p) => p.description],
  ['Kind and layer', (p) => `${p.kindName}. ${p.layerName}.`],
  ['Origin', (p) => `${p.origin.by.join(', ')}, ${p.origin.year}`],
  ['With AI', (p) => `${p.aiEra.statusName}. ${p.aiEra.summary}`],
  ['What people mean by it', (p) => p.whatPeopleMean],
  ['Words used here', (p) => p.wordsUsedHere],
  ['What it solves', (p) => p.whatItSolves],
  ['What it does not solve', (p) => p.whatItDoesNotSolve],
  ['When it fits, when it strains', (p) => p.whenItFits],
  ['Strengths and weaknesses', (p) => p.strengthsAndWeaknesses],
  ['Relations among these', (p) => p.relations.map((r) => `- ${r.label} ${r.title}: ${r.note}`).join('\n') || 'None recorded.'],
  ['Sources', (p) => sourceLines(p.sources)],
];

export function comparison(processes, pages) {
  return [
    ...COMPARED.flatMap(([name, of]) => {
      const written = processes.filter((p) => of(p));
      return written.length ? [`## ${name}\n\n${written.map((p) => `### ${p.title}\n${of(p)}`).join('\n\n')}`] : [];
    }),
    ...(pages.length ? [`## Pages that set these side by side\n\n${pages.map((p) => `- ${p.title}: ${p.url}`).join('\n')}`] : []),
  ].join('\n\n');
}

export function relations(entry) {
  return [
    `# How ${entry.title} relates`,
    entry.url,
    '',
    ...(entry.relations.length
      ? entry.relations.map((r) => `- ${r.label} ${r.title}${r.url ? ` (${r.url})` : ' (no page yet)'}: ${r.note}`)
      : ['No relations recorded.']),
    ...(entry.pages.length ? ['', 'Appears on:', ...entry.pages.map((p) => `- ${p.title} (${p.type}): ${p.url}`)] : []),
    '',
    'Sources of the page:',
    sourceLines(entry.sources),
  ].join('\n');
}
