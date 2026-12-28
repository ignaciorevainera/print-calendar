import { readFileSync } from 'fs';
import { resolve } from 'path';
import { describe, expect, it } from 'vitest';

describe('metadata.json', () => {
  it('no promete un buscador inexistente', () => {
    const raw = readFileSync(resolve(process.cwd(), 'metadata.json'), 'utf8');
    expect(raw.toLowerCase()).not.toContain('buscador');
  });

  it('es JSON válido con descripción no vacía', () => {
    const raw = readFileSync(resolve(process.cwd(), 'metadata.json'), 'utf8');
    const parsed = JSON.parse(raw) as { description?: string };
    expect(typeof parsed.description).toBe('string');
    expect((parsed.description ?? '').length).toBeGreaterThan(0);
  });

  it('no fija un año en el nombre', () => {
    const raw = readFileSync(resolve(process.cwd(), 'metadata.json'), 'utf8');
    const parsed = JSON.parse(raw) as { name?: string };
    expect(typeof parsed.name).toBe('string');
    expect((parsed.name ?? '').length).toBeGreaterThan(0);
    expect(parsed.name ?? '').not.toMatch(/\b\d{4}\b/);
  });
});

describe('SEO y archivos públicos', () => {
  it('index.html incluye título, canonical, Open Graph, noscript y JSON-LD', () => {
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8');
    expect(html).toContain('<title>Print Calendar — Calendario imprimible A4</title>');
    expect(html).toContain('rel="canonical"');
    expect(html).toContain('https://print-calendar-kappa.vercel.app/');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');
    expect(html).toContain('<noscript>');
    expect(html).toContain('necesita JavaScript');
    expect(html).toContain('"@type": "WebApplication"');
    expect(html).toContain('Calendario imprimible A4 horizontal para marcar días');
  });

  it('publica robots, sitemap, manifiesto y página 404 en español', () => {
    const robots = readFileSync(resolve(process.cwd(), 'public/robots.txt'), 'utf8');
    const sitemap = readFileSync(resolve(process.cwd(), 'public/sitemap.xml'), 'utf8');
    const manifest = JSON.parse(
      readFileSync(resolve(process.cwd(), 'public/site.webmanifest'), 'utf8'),
    ) as { lang?: string; start_url?: string; scope?: string; display?: string; description?: string };
    const notFound = readFileSync(resolve(process.cwd(), 'public/404.html'), 'utf8');
    const vercel = JSON.parse(readFileSync(resolve(process.cwd(), 'vercel.json'), 'utf8')) as {
      redirects?: { source: string; destination: string; permanent: boolean }[];
    };

    expect(robots).toContain('Allow: /');
    expect(robots).toContain('Sitemap: https://print-calendar-kappa.vercel.app/sitemap.xml');
    expect(sitemap).toContain('https://print-calendar-kappa.vercel.app/');
    expect(manifest.lang).toBe('es-AR');
    expect(manifest.start_url).toBe('/');
    expect(manifest.scope).toBe('/');
    expect(manifest.display).toBe('standalone');
    expect((manifest.description ?? '').length).toBeGreaterThan(0);
    expect(notFound).toContain('Página no encontrada');
    expect(notFound).toContain('href="/"');
    expect(vercel.redirects?.[0]).toEqual({
      source: '/index.html',
      destination: '/',
      permanent: true,
    });
  });
});
