import { AUDIENCES, loadBlogTemplate, renderAudiencePage, withSecurityHeaders } from '../../_lib/blog.js';
import { PUBLISHED_POSTS } from '../../_lib/publications.js';

export async function onRequestGet(context) {
  const key = context.params.audience;
  const errorHeaders = withSecurityHeaders({ 'cache-control': 'no-store', 'x-robots-tag': 'noindex' });
  if (!AUDIENCES.has(key)) return new Response('Page not found.', { status: 404, headers: errorHeaders });
  const template = await loadBlogTemplate(context);
  if (!template) return new Response('Blog template unavailable.', { status: 500, headers: errorHeaders });
  const { html, empty } = renderAudiencePage(template, key, PUBLISHED_POSTS);
  return new Response(html, { headers: withSecurityHeaders({
    'content-type': 'text/html; charset=utf-8',
    'cache-control': 'public, max-age=300, s-maxage=300',
    ...(empty ? { 'x-robots-tag': 'noindex' } : {})
  }) });
}
