/**
 * Research Fetcher - Búsqueda de papers y estudios reales
 * Usa APIs públicas: Semantic Scholar, arXiv, CrossRef
 */

import axios from 'axios';

export interface ResearchPaper {
  title: string;
  authors: string[];
  year: number;
  abstract: string;
  url: string;
  source: 'semantic-scholar' | 'arxiv' | 'crossref';
  citationCount?: number;
  doi?: string;
  venue?: string;
}

export interface ResearchQuery {
  keywords: string[];
  minYear?: number;
  limit?: number;
}

/**
 * Semantic Scholar API - Excelente para papers de IA/ML
 */
async function searchSemanticScholar(query: string, limit = 10): Promise<ResearchPaper[]> {
  try {
    const response = await axios.get('https://api.semanticscholar.org/graph/v1/paper/search', {
      params: {
        query,
        limit,
        fields: 'title,authors,year,abstract,url,citationCount,venue,externalIds',
        year: '2023-2026', // Solo papers recientes
      },
      headers: {
        'x-api-key': process.env.SEMANTIC_SCHOLAR_API_KEY || '',
      },
    });

    return response.data.data.map((paper: any) => ({
      title: paper.title,
      authors: paper.authors?.map((a: any) => a.name) || [],
      year: paper.year,
      abstract: paper.abstract || '',
      url: paper.url || `https://www.semanticscholar.org/paper/${paper.paperId}`,
      source: 'semantic-scholar' as const,
      citationCount: paper.citationCount,
      doi: paper.externalIds?.DOI,
      venue: paper.venue,
    }));
  } catch (error) {
    console.error('Error fetching from Semantic Scholar:', error);
    return [];
  }
}

/**
 * arXiv API - Papers de CS, ML, AI
 */
async function searchArxiv(query: string, limit = 10): Promise<ResearchPaper[]> {
  try {
    const response = await axios.get('http://export.arxiv.org/api/query', {
      params: {
        search_query: `all:${query}`,
        start: 0,
        max_results: limit,
        sortBy: 'submittedDate',
        sortOrder: 'descending',
      },
    });

    // Parse XML response (simplified - en producción usa xml2js)
    const entries = response.data.match(/<entry>[\s\S]*?<\/entry>/g) || [];

    return entries.map((entry: string) => {
      const title = entry.match(/<title>(.*?)<\/title>/)?.[1]?.trim() || '';
      const summary = entry.match(/<summary>(.*?)<\/summary>/)?.[1]?.trim() || '';
      const published = entry.match(/<published>(.*?)<\/published>/)?.[1] || '';
      const id = entry.match(/<id>(.*?)<\/id>/)?.[1] || '';
      const authors = entry.match(/<name>(.*?)<\/name>/g)?.map(a =>
        a.replace(/<\/?name>/g, '').trim()
      ) || [];

      return {
        title: title.replace(/\n/g, ' '),
        authors,
        year: new Date(published).getFullYear(),
        abstract: summary.replace(/\n/g, ' '),
        url: id,
        source: 'arxiv' as const,
      };
    }).filter(p => p.year >= 2023);
  } catch (error) {
    console.error('Error fetching from arXiv:', error);
    return [];
  }
}

/**
 * CrossRef API - Papers publicados con DOI
 */
async function searchCrossRef(query: string, limit = 10): Promise<ResearchPaper[]> {
  try {
    const response = await axios.get('https://api.crossref.org/works', {
      params: {
        query,
        rows: limit,
        filter: 'from-pub-date:2023',
        sort: 'published',
        order: 'desc',
      },
    });

    return response.data.message.items.map((item: any) => ({
      title: item.title?.[0] || '',
      authors: item.author?.map((a: any) => `${a.given} ${a.family}`) || [],
      year: item.published?.['date-parts']?.[0]?.[0] || new Date().getFullYear(),
      abstract: item.abstract || '',
      url: item.URL || `https://doi.org/${item.DOI}`,
      source: 'crossref' as const,
      doi: item.DOI,
      venue: item['container-title']?.[0],
    }));
  } catch (error) {
    console.error('Error fetching from CrossRef:', error);
    return [];
  }
}

/**
 * Búsqueda agregada de múltiples fuentes
 */
export async function searchResearch(queryConfig: ResearchQuery): Promise<ResearchPaper[]> {
  const searchTerms = queryConfig.keywords.join(' ');
  const limit = queryConfig.limit || 5;

  console.log(`🔍 Buscando research: "${searchTerms}"...`);

  // Búsqueda paralela en todas las fuentes
  const [semanticResults, arxivResults, crossrefResults] = await Promise.all([
    searchSemanticScholar(searchTerms, limit),
    searchArxiv(searchTerms, limit),
    searchCrossRef(searchTerms, limit),
  ]);

  const allResults = [...semanticResults, ...arxivResults, ...crossrefResults];

  // Filtrar por año mínimo si se especifica
  const filtered = queryConfig.minYear
    ? allResults.filter(p => p.year >= queryConfig.minYear!)
    : allResults;

  // Ordenar por citaciones (si disponible) y año
  const sorted = filtered.sort((a, b) => {
    if (a.citationCount && b.citationCount) {
      return b.citationCount - a.citationCount;
    }
    return b.year - a.year;
  });

  console.log(`✅ Encontrados ${sorted.length} papers relevantes`);

  return sorted.slice(0, limit * 2); // Retornar top papers
}

/**
 * Temas pre-definidos para búsqueda diaria (simplificados)
 */
export const RESEARCH_TOPICS = [
  {
    topic: 'Capacitación en IA',
    keywords: ['AI training', 'AI skills', 'AI literacy', 'AI education'],
  },
  {
    topic: 'IA en Empresas',
    keywords: ['AI business', 'AI enterprise', 'AI productivity', 'AI adoption'],
  },
  {
    topic: 'Automatización',
    keywords: ['AI automation', 'business automation', 'AI efficiency'],
  },
  {
    topic: 'ChatGPT y IA Generativa',
    keywords: ['ChatGPT', 'generative AI', 'LLM', 'AI content'],
  },
  {
    topic: 'Riesgos de IA',
    keywords: ['AI risk', 'AI security', 'AI ethics', 'AI safety'],
  },
  {
    topic: 'ROI de IA',
    keywords: ['AI ROI', 'AI value', 'AI investment', 'AI benefits'],
  },
  {
    topic: 'Cambio Cultural',
    keywords: ['digital transformation', 'change management', 'AI culture'],
  },
  {
    topic: 'Regulación de IA',
    keywords: ['AI regulation', 'AI compliance', 'AI governance'],
  },
];
