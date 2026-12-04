import { AUDIENCES, withSecurityHeaders } from '../../_lib/blog.js';
import { serveCollection } from '../../_lib/blog-collection.js';

export function onRequestGet(context) {
  const key = context.params.audience;
  if (AUDIENCES.has(key)) return serveCollection(context, key);
  return new Response('Page not found.', {
    status: 404, headers: withSecurityHeaders({ 'cache-control': 'no-store', 'x-robots-tag': 'noindex' })
  });
}
