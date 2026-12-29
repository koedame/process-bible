export const respond = (body, type) => new Response(body, { headers: { 'Content-Type': `${type}; charset=utf-8` } });
export const markdown = (body) => respond(body, 'text/markdown');
export const plain = (body) => respond(body, 'text/plain');
