import { loadBlogTemplate, renderCollectionPage, withSecurityHeaders } from './blog.js';
import { PUBLISHED_POSTS } from './publications.js';

export async function serveCollection(context, key) {
  const errorHeaders = withSecurityHeaders({ 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
  const template = await loadBlogTemplate(context);
  if (!template) return new Response('Blog template unavailable.', { status: 500, headers: errorHeaders });
  const { html, empty } = renderCollectionPage(template, key, PUBLISHED_POSTS);
  return new Response(html, { headers: withSecurityHeaders({
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'public, max-age=300, s-maxage=300',
    ...(empty ? { 'x-robots-tag': 'noindex' } : {})
  }) });
}
