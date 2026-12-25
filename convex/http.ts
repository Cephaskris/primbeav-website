import { httpRouter } from 'convex/server';
import { httpAction } from './_generated/server';
import { api } from './_generated/api';

const http = httpRouter();

http.route({
  path: '/preview',
  method: 'GET',
  handler: httpAction(async (ctx, request) => {
    const url = new URL(request.url);
    const slug = url.searchParams.get('slug') ?? '';
    if (!slug) {
      return new Response('Missing preview slug', { status: 400 });
    }

    const preview = await ctx.runQuery(api.leads.getLeadBySlugPublic, { previewSlug: slug });
    if (!preview || preview.sampleType !== 'html' || !preview.sampleHtml) {
      return new Response('Preview not found', { status: 404 });
    }

    return new Response(preview.sampleHtml, {
      status: 200,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
        'Content-Security-Policy':
          "default-src 'self' https: data: blob: 'unsafe-inline' 'unsafe-eval'; frame-ancestors *;",
      },
    });
  }),
});

export default http;
