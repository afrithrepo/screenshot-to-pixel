import { createFileRoute } from '@tanstack/react-router';
import { settings } from '../data/settings';
import { products } from '../data/products';
export const Route = createFileRoute('/sitemap.xml')({
  server: { handlers: { GET: ({ request }) => {
    const origin = settings.websiteUrl || new URL(request.url).origin;
    const paths = ['/', '/shop', '/modern-bakes', '/traditional-treats', '/our-story', '/contact', '/privacy', '/terms', ...products.map(p => `/products/${p.id}`)];
    const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
    return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path => `<url><loc>${escape(origin + path)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
  } } },
});
