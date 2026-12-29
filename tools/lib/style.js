import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

export const MAX_SENTENCE_WORDS = 50;

export function loadStyle(path = fileURLToPath(new URL('../style.yaml', import.meta.url))) {
  const data = parse(readFileSync(path, 'utf8'));
  return {
    words: data.words.map((w) => new RegExp(`(?<![\\p{L}\\p{N}-])(?:${w})(?![\\p{L}\\p{N}-])`, 'iu')),
    allowed: data.allowed_terms.map((w) => new RegExp(w, 'giu')),
    phrases: data.phrases.map((p) => ({ pattern: new RegExp(p.pattern, 'iu'), fix: p.fix })),
  };
}

const ABBREVIATIONS = /\b(e\.g|i\.e|vs|etc|cf|approx)\./gi;
const readable = (text) =>
  text
    .replace(/``[^\n]*?``|`[^`\n]*`/g, 'Code')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/https?:\/\/[^\s<>()]+/gi, 'url')
    .replace(/\[\^[^\]]+\]/g, '')
    .replace(/\*\*|\*|__/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export const countWords = (text) => text.split(/\s+/).filter((t) => /[\p{L}\p{N}]/u.test(t)).length;

export const sentences = (text) =>
  text.replace(ABBREVIATIONS, (m) => m.slice(0, -1)).split(/(?<=[.!?])["”')\]]*\s+(?=["“'‘(\[]?[A-Z0-9])/);

export function styleProblems(raw, style, paragraph = raw) {
  const problems = [];
  const add = (code, message) => problems.push({ code, message });
  const full = readable(raw);
  let own = full.replace(/"[^"]*"|“[^”]*”/g, 'quote');
  for (const sentence of sentences(full)) {
    const words = countWords(sentence);
    if (words > MAX_SENTENCE_WORDS) {
      add('long-sentence', `a sentence of ${words} words (limit ${MAX_SENTENCE_WORDS}); split it. It starts "${sentence.slice(0, 60)}..."`);
    }
  }
  if ((own.match(/—| – | -- /g) ?? []).length >= 2) add('em-dashes', 'two or more dashes in one paragraph; rewrite with commas, colons or two sentences.');
  if (/(?![©®™])\p{Extended_Pictographic}/u.test(own)) add('emoji', 'remove the emoji.');
  for (const phrase of style.phrases) {
    const hit = phrase.pattern.exec(own);
    if (hit) add('stock-phrase', `"${hit[0]}" is a stock phrasing. ${phrase.fix}`);
  }
  for (const term of style.allowed) own = own.replace(term, 'term');
  for (const word of style.words) {
    const hit = word.exec(own);
    if (hit) add('ornament-word', `"${hit[0]}" decorates without saying anything; say what happens, with a number or a name.`);
  }
  if (/\bbest[- ]practices?\b/i.test(own) && !/\[\^[^\]]+\]/.test(paragraph)) {
    add('unsupported-best-practice', '"best practice" needs a source [^key] in the same paragraph, or say who recommends it.');
  }
  return problems;
}
