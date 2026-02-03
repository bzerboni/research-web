/**
 * Content Generator - Genera artículos usando Claude API con citas reales
 */

import Anthropic from '@anthropic-ai/sdk';
import { ResearchPaper } from './research-fetcher.js';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface Article {
  title: string;
  subtitle: string;
  slug: string;
  content: string;
  featuredImage?: string;
  imageAlt?: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
    ogImage?: string;
  };
  citations: {
    text: string;
    source: ResearchPaper;
  }[];
  publishDate: string;
  readTime: number;
  category: string;
}

/**
 * Genera un artículo completo con Claude API
 */
export async function generateArticle(
  topic: string,
  papers: ResearchPaper[],
  articleNumber: number
): Promise<Article> {
  console.log(`📝 Generando artículo ${articleNumber} sobre: ${topic}...`);

  const prompt = buildPrompt(topic, papers);

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-5-20250929',
    max_tokens: 8000,
    temperature: 1,
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
  });

  const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

  // Parse la respuesta estructurada
  const article = parseArticleResponse(responseText, topic, papers);

  console.log(`✅ Artículo generado: "${article.title}"`);

  return article;
}

/**
 * Construye el prompt para Claude con los papers de research
 */
function buildPrompt(topic: string, papers: ResearchPaper[]): string {
  const papersContext = papers
    .slice(0, 10)
    .map(
      (p, i) => `
[${i + 1}] "${p.title}"
    Autores: ${p.authors.slice(0, 3).join(', ')}${p.authors.length > 3 ? ' et al.' : ''}
    Año: ${p.year}
    ${p.venue ? `Publicado en: ${p.venue}` : ''}
    ${p.citationCount ? `Citaciones: ${p.citationCount}` : ''}
    Abstract: ${p.abstract.slice(0, 400)}...
    URL: ${p.url}
    ${p.doi ? `DOI: ${p.doi}` : ''}
`
    )
    .join('\n---\n');

  return `Eres un investigador senior y redactor especializado en IA aplicada a empresas. Tu misión es generar CONTENIDO DE ALTO VALOR para una empresa que ofrece capacitaciones y programas de formación en Inteligencia Artificial para corporaciones.

TEMA DEL ARTÍCULO: ${topic}

RESEARCH PAPERS DISPONIBLES (debes citar AL MENOS 5-7 de estos):
${papersContext}

INSTRUCCIONES CRÍTICAS:

1. **TÍTULO**: Crea un título SIMPLE y directo. Ejemplos:
   - "Cómo capacitar a tu equipo en IA en 4 pasos"
   - "Guía práctica: IA para aumentar productividad"
   - "Los 3 errores más comunes al implementar ChatGPT"
   - Evita porcentajes exagerados y lenguaje alarmista
   - Usa un tono práctico y educativo, no sensacionalista

2. **ESTRUCTURA OBLIGATORIA** (FORMATO ULTRA CORTO):
   - Subtítulo (1 línea)
   - Introducción (40-50 palabras): 2-3 oraciones sobre por qué importa
   - Cuerpo: EXACTAMENTE 3 puntos. Cada punto:
     * Título breve
     * 1 ÚNICO párrafo de 2-3 oraciones
     * 1 cita [1]
     * 1 consejo en 1 oración
   - Conclusión (30-40 palabras): 2 oraciones + CTA

   CRÍTICO: Cada punto debe ser CORTÍSIMO. No más de 60 palabras por punto.

3. **USO DE CITAS**:
   - Cita 3-4 papers diferentes (calidad > cantidad)
   - Formato: "Según [autor et al., año], [hallazgo] [1]"
   - Referencias al final con URL

4. **DATOS Y LENGUAJE**:
   - Extrae datos REALES de los papers
   - Usa lenguaje SIMPLE y directo
   - Evita jerga técnica innecesaria
   - Explica conceptos complejos de forma clara

5. **SEO Y AUDIENCIA**:
   - Audiencia: Personas ocupadas que leen en 1-2 minutos
   - Tono: Súper directo, sin relleno
   - Longitud MÁXIMA: 250-300 palabras TOTAL
   - Si pasas de 300 palabras, ACORTA más
   - Elimina toda palabra innecesaria
   - Usa **negritas** solo para lo más importante

6. **FORMATO DE SALIDA** (JSON):
Responde SOLO con un objeto JSON válido con esta estructura:

{
  "title": "Tu título potente aquí",
  "subtitle": "Tu subtítulo enganchador aquí",
  "introduction": "Introducción completa...",
  "points": [
    {
      "number": 1,
      "title": "Título del punto",
      "content": "Contenido completo con párrafos... Según [Smith et al., 2024], el 67% de las empresas... [1]. Otro dato importante de [Jones et al., 2025] muestra que... [3].",
      "citations": [1, 3]
    }
  ],
  "conclusion": "Conclusión completa con CTA...",
  "keywords": ["keyword1", "keyword2", ...],
  "metaDescription": "Meta descripción SEO de 150-160 caracteres"
}

Asegúrate de que el JSON sea válido (sin saltos de línea innecesarios en strings, escapa comillas, etc.).

¡Genera un artículo EXCEPCIONAL que demuestre autoridad y haga que los ejecutivos quieran contratar capacitación en IA!`;
}

/**
 * Genera URL de imagen desde Unsplash
 */
function generateImageUrl(topic: string): { url: string; alt: string } {
  // Keywords por categoría para mejores imágenes
  const imageKeywords: Record<string, string> = {
    'AI Governance and Ethics': 'artificial-intelligence,ethics,business',
    'Agentic AI and Autonomous Systems': 'robotics,automation,technology',
    'AI Skills Gap and Training': 'education,learning,technology',
    'AI ROI and Business Value': 'business,analytics,growth',
    'Generative AI in Enterprise': 'artificial-intelligence,innovation',
    'AI Risk and Compliance': 'security,compliance,technology',
    'Small Language Models': 'technology,computing,innovation',
    'Multimodal AI': 'technology,vision,innovation',
    'AI Cultural Change': 'teamwork,collaboration,digital',
    'EU AI Act and Regulation': 'law,regulation,technology',
  };

  const keywords = imageKeywords[topic] || 'artificial-intelligence,technology,business';

  return {
    url: `https://source.unsplash.com/1200x630/?${keywords}`,
    alt: `Imagen ilustrativa sobre ${topic}`,
  };
}

/**
 * Parsea la respuesta de Claude en estructura de artículo
 */
function parseArticleResponse(
  response: string,
  topic: string,
  papers: ResearchPaper[]
): Article {
  try {
    // Extraer JSON de la respuesta (puede venir con markdown)
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No JSON found in response');
    }

    const data = JSON.parse(jsonMatch[0]);

    // Construir contenido HTML completo
    const content = buildHTMLContent(data, papers);

    // Crear slug from title
    const slug = data.title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    // Extraer citas usadas
    const citationNumbers = new Set<number>();
    data.points.forEach((point: any) => {
      if (point.citations) {
        point.citations.forEach((num: number) => citationNumbers.add(num));
      }
    });

    const citations = Array.from(citationNumbers)
      .sort((a, b) => a - b)
      .map((num) => ({
        text: `[${num}]`,
        source: papers[num - 1] || papers[0],
      }));

    // Calcular tiempo de lectura (palabras / 200 wpm)
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    const readTime = Math.ceil(wordCount / 200);

    // Generar imagen
    const image = generateImageUrl(topic);

    return {
      title: data.title,
      subtitle: data.subtitle,
      slug,
      content,
      featuredImage: image.url,
      imageAlt: image.alt,
      seo: {
        metaTitle: data.title.slice(0, 60),
        metaDescription: data.metaDescription,
        keywords: data.keywords,
        ogImage: image.url,
      },
      citations,
      publishDate: new Date().toISOString(),
      readTime,
      category: topic,
    };
  } catch (error) {
    console.error('Error parsing article response:', error);
    throw new Error(`Failed to parse article: ${error}`);
  }
}

/**
 * Convierte markdown bold (**texto**) a HTML <strong>
 */
function formatTextWithBold(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

/**
 * Construye HTML semántico y SEO-friendly con mejor espaciado
 */
function buildHTMLContent(data: any, papers: ResearchPaper[]): string {
  const pointsHTML = data.points
    .map(
      (point: any) => `
    <section class="article-point" style="margin-bottom: 3rem;">
      <h2 style="margin-bottom: 1.5rem;">${point.number}. ${point.title}</h2>
      ${point.content
        .split('\n\n')
        .map((para: string) => `<p style="margin-bottom: 1.25rem; line-height: 1.8;">${formatTextWithBold(para)}</p>`)
        .join('\n      ')}
    </section>
  `
    )
    .join('\n');

  const referencesHTML = papers
    .slice(0, 10)
    .map(
      (paper, i) => `
    <li id="ref-${i + 1}">
      <strong>[${i + 1}]</strong> ${paper.authors.slice(0, 3).join(', ')}${
        paper.authors.length > 3 ? ' et al.' : ''
      } (${paper.year}).
      <em>${paper.title}</em>.
      ${paper.venue ? `${paper.venue}. ` : ''}
      ${paper.doi ? `DOI: <a href="https://doi.org/${paper.doi}" target="_blank" rel="noopener">${paper.doi}</a>. ` : ''}
      <a href="${paper.url}" target="_blank" rel="noopener">Link</a>
    </li>
  `
    )
    .join('\n');

  return `
<article class="research-article">
  <header style="margin-bottom: 2.5rem;">
    <h1 style="margin-bottom: 1rem;">${data.title}</h1>
    <p class="subtitle" style="font-size: 1.125rem; line-height: 1.6; color: #6B7280;">${formatTextWithBold(data.subtitle)}</p>
  </header>

  <section class="introduction" style="margin-bottom: 3rem;">
    ${data.introduction
      .split('\n\n')
      .map((para: string) => `<p style="margin-bottom: 1.25rem; line-height: 1.8;">${formatTextWithBold(para)}</p>`)
      .join('\n    ')}
  </section>

  ${pointsHTML}

  <section class="conclusion" style="margin-top: 3rem; padding-top: 2rem; border-top: 2px solid #E5E7EB;">
    <h2 style="margin-bottom: 1.5rem;">Conclusión</h2>
    ${data.conclusion
      .split('\n\n')
      .map((para: string) => `<p style="margin-bottom: 1.25rem; line-height: 1.8;">${formatTextWithBold(para)}</p>`)
      .join('\n    ')}
  </section>

  <section class="references" style="margin-top: 3rem; padding-top: 2rem; border-top: 2px solid #E5E7EB;">
    <h2 style="margin-bottom: 1.5rem;">Referencias</h2>
    <ol style="line-height: 1.8;">
      ${referencesHTML}
    </ol>
  </section>
</article>
  `.trim();
}

/**
 * Genera múltiples artículos en paralelo (con rate limiting)
 */
export async function generateMultipleArticles(
  topics: { topic: string; papers: ResearchPaper[] }[],
  count: number = 3
): Promise<Article[]> {
  const articles: Article[] = [];

  // Generar secuencialmente para evitar rate limits
  for (let i = 0; i < Math.min(count, topics.length); i++) {
    const { topic, papers } = topics[i];
    const article = await generateArticle(topic, papers, i + 1);
    articles.push(article);

    // Pequeña pausa entre llamadas
    if (i < count - 1) {
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }

  return articles;
}
