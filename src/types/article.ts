/**
 * Shared TypeScript types
 */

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
