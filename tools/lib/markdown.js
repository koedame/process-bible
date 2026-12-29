import { fromMarkdown } from 'mdast-util-from-markdown';
import { gfmFromMarkdown } from 'mdast-util-gfm';
import { gfm } from 'micromark-extension-gfm';

export const FOOTNOTE_REF = /\[\^([^\]\s]+)\](?!:)/g;

const ONLY_COMMENTS = /^(?:\s|<!--(?:-?>|(?!-?>)(?:(?!--!?>)[\s\S])*--!?>))*$/;

export const parseTree = (markdown) => fromMarkdown(markdown, { extensions: [gfm()], mdastExtensions: [gfmFromMarkdown()] });

export const isComment = (node) => node.type === 'html' && ONLY_COMMENTS.test(node.value);

function definitions(tree) {
  const found = new Map();
  const walk = (node) => {
    if (node.type === 'definition') found.set(node.identifier, node.url);
    node.children?.forEach(walk);
  };
  walk(tree);
  return found;
}

function placeUnpositioned(node, position) {
  node.position ??= position;
  node.children?.forEach((child) => placeUnpositioned(child, node.position));
}

export function parseBody(body, firstLine = 1) {
  const tree = parseTree(body);
  placeUnpositioned(tree, tree.position);
  const defined = definitions(tree);
  const headings = [];
  const blocks = [];
  const html = [];
  const links = [];
  const images = [];
  let section = null;

  const lineOf = (node) => firstLine + node.position.start.line - 1;

  const inline = (node) => {
    const children = () => (node.children ?? []).map(inline).join('');
    switch (node.type) {
      case 'text':
        return node.value;
      case 'inlineCode':
        return 'Code';
      case 'strong':
        return `**${children()}**`;
      case 'break':
        return ' ';
      case 'footnoteReference':
        return `[^${node.label ?? node.identifier}]`;
      case 'html':
        if (!isComment(node)) html.push(lineOf(node));
        return '';
      case 'link':
      case 'linkReference':
        links.push({ url: node.url ?? defined.get(node.identifier), line: lineOf(node) });
        return children();
      case 'image':
      case 'imageReference':
        images.push({ url: node.url ?? defined.get(node.identifier), alt: node.alt ?? '', line: lineOf(node), section });
        return '';
      default:
        return children();
    }
  };

  const plain = (node) => inline(node).replace(/\s+/g, ' ').trim();

  const add = (kind, node, parts) => {
    const kept = parts.filter((part) => part !== '');
    blocks.push({ kind, line: lineOf(node), section, parts: kept, text: kept.join(' '), ...(kind === 'row' && { cells: parts }) });
  };

  const quoted = (node) => {
    if (node.type === 'paragraph' || node.type === 'heading') return [plain(node)];
    if (node.type === 'html') inline(node);
    return (node.children ?? []).flatMap(quoted);
  };

  const block = (node) => {
    switch (node.type) {
      case 'heading':
        if (node.depth <= 2) section = node.depth === 2 ? plain(node) : null;
        headings.push({ level: node.depth, text: plain(node), line: lineOf(node) });
        break;
      case 'paragraph':
        add('paragraph', node, [plain(node)]);
        break;
      case 'blockquote':
        add('quote', node, quoted(node));
        break;
      case 'list':
        for (const item of node.children) {
          const own = item.children.filter((child) => child.type === 'paragraph' || child.type === 'heading');
          if (own.length) add('item', item, own.map(plain));
          item.children.filter((child) => !own.includes(child)).forEach(block);
        }
        break;
      case 'table':
        node.children.forEach((row, i) => add(i === 0 ? 'header' : 'row', row, row.children.map(plain)));
        break;
      case 'footnoteDefinition':
        add('footnote', node, node.children.map(plain));
        break;
      case 'html':
        inline(node);
        break;
      default:
        node.children?.forEach(block);
    }
  };

  tree.children.forEach(block);
  return { headings, blocks, html, links, images };
}
