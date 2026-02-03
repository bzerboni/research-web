/**
 * Article Publisher - Guarda artículos en filesystem y genera metadata
 */

import fs from 'fs/promises';
import path from 'path';
import { Article } from './content-generator.js';

const ARTICLES_DIR = path.join(process.cwd(), 'public', 'articles');
const METADATA_FILE = path.join(process.cwd(), 'public', 'articles-metadata.json');

export interface ArticleMetadata {
  slug: string;
  title: string;
  subtitle: string;
  publishDate: string;
  readTime: number;
  category: string;
  featuredImage?: string;
  imageAlt?: string;
  seo: Article['seo'];
}

/**
 * Inicializa directorios necesarios
 */
async function ensureDirectories() {
  await fs.mkdir(ARTICLES_DIR, { recursive: true });
}

/**
 * Publica un artículo (guarda JSON + HTML)
 */
export async function publishArticle(article: Article): Promise<void> {
  await ensureDirectories();

  const articlePath = path.join(ARTICLES_DIR, `${article.slug}.json`);

  // Guardar artículo completo como JSON
  await fs.writeFile(
    articlePath,
    JSON.stringify(article, null, 2),
    'utf-8'
  );

  console.log(`✅ Artículo publicado: ${article.slug}`);
}

/**
 * Actualiza metadata global (índice de artículos)
 */
export async function updateMetadata(articles: Article[]): Promise<void> {
  await ensureDirectories();

  // Leer metadata existente
  let existingMetadata: ArticleMetadata[] = [];
  try {
    const data = await fs.readFile(METADATA_FILE, 'utf-8');
    existingMetadata = JSON.parse(data);
  } catch {
    // Primera vez, archivo no existe
  }

  // Agregar nueva metadata (evitar duplicados por slug)
  const newMetadata: ArticleMetadata[] = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    subtitle: a.subtitle,
    publishDate: a.publishDate,
    readTime: a.readTime,
    category: a.category,
    featuredImage: a.featuredImage,
    imageAlt: a.imageAlt,
    seo: a.seo,
  }));

  const slugs = new Set(existingMetadata.map((m) => m.slug));
  const toAdd = newMetadata.filter((m) => !slugs.has(m.slug));

  const updatedMetadata = [...toAdd, ...existingMetadata].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  // Guardar metadata actualizada
  await fs.writeFile(
    METADATA_FILE,
    JSON.stringify(updatedMetadata, null, 2),
    'utf-8'
  );

  console.log(`✅ Metadata actualizada: ${updatedMetadata.length} artículos totales`);
}

/**
 * Genera sitemap.xml para SEO
 */
export async function generateSitemap(articles: Article[]): Promise<void> {
  const baseUrl = process.env.SITE_URL || 'https://your-site.lovable.app';

  const urls = articles.map((article) => {
    return `
  <url>
    <loc>${baseUrl}/articulo/${article.slug}</loc>
    <lastmod>${new Date(article.publishDate).toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`;
  }).join('');

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  ${urls}
</urlset>`;

  await fs.writeFile(
    path.join(process.cwd(), 'public', 'sitemap.xml'),
    sitemap,
    'utf-8'
  );

  console.log('✅ Sitemap generado');
}

/**
 * Genera RSS feed
 */
export async function generateRSS(articles: Article[]): Promise<void> {
  const baseUrl = process.env.SITE_URL || 'https://your-site.lovable.app';
  const siteName = process.env.SITE_NAME || 'AI Training Insights';

  const items = articles.slice(0, 20).map((article) => {
    const contentPreview = article.content.replace(/<[^>]*>/g, '').slice(0, 500);
    return `
    <item>
      <title><![CDATA[${article.title}]]></title>
      <link>${baseUrl}/articulo/${article.slug}</link>
      <guid isPermaLink="true">${baseUrl}/articulo/${article.slug}</guid>
      <description><![CDATA[${article.subtitle}]]></description>
      <content:encoded><![CDATA[${contentPreview}...]]></content:encoded>
      <pubDate>${new Date(article.publishDate).toUTCString()}</pubDate>
      <category>${article.category}</category>
    </item>`;
  }).join('');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${siteName}</title>
    <link>${baseUrl}</link>
    <description>Insights y análisis sobre IA empresarial, capacitación y transformación digital</description>
    <language>es</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`;

  await fs.writeFile(
    path.join(process.cwd(), 'public', 'rss.xml'),
    rss,
    'utf-8'
  );

  console.log('✅ RSS feed generado');
}

/**
 * Publica todos los artículos y genera assets SEO
 */
export async function publishAll(articles: Article[]): Promise<void> {
  console.log(`\n📦 Publicando ${articles.length} artículos...`);

  // Publicar cada artículo
  for (const article of articles) {
    await publishArticle(article);
  }

  // Actualizar metadata global
  await updateMetadata(articles);

  // Generar sitemap
  await generateSitemap(articles);

  // Generar RSS
  await generateRSS(articles);

  console.log('\n✅ Publicación completada exitosamente!\n');
}
