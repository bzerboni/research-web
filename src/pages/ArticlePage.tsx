/**
 * ArticlePage - Vista individual de artículo
 */

import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { SEO } from '../components/SEO';

interface Article {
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
  };
  citations: {
    text: string;
    source: any;
  }[];
  publishDate: string;
  readTime: number;
  category: string;
}

export function ArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!slug) return;

    // Cargar artículo
    fetch(`/articles/${slug}.json`)
      .then((res) => {
        if (!res.ok) throw new Error('Article not found');
        return res.json();
      })
      .then((data) => {
        setArticle(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading article:', error);
        setError(true);
        setLoading(false);
      });
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando artículo...</p>
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Artículo no encontrado
          </h1>
          <Link to="/" className="text-blue-600 hover:underline">
            Volver al inicio
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={article.seo.metaTitle}
        description={article.seo.metaDescription}
        keywords={article.seo.keywords}
        type="article"
        url={`/articulo/${article.slug}`}
        publishedTime={article.publishDate}
      />

      <div className="min-h-screen bg-white">
        {/* Breadcrumb */}
        <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Link
            to="/"
            className="text-blue-600 hover:underline inline-flex items-center"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Volver a artículos
          </Link>
        </nav>

        {/* Article Header */}
        <header className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-sm font-semibold text-blue-600 bg-blue-100 rounded-full">
              {article.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>

          <p className="text-xl text-gray-600 mb-6 leading-relaxed">
            {article.subtitle}
          </p>

          <div className="flex items-center text-sm text-gray-500 space-x-4 border-t border-b border-gray-200 py-4">
            <time dateTime={article.publishDate}>
              {format(new Date(article.publishDate), "d 'de' MMMM, yyyy", {
                locale: es,
              })}
            </time>
            <span>•</span>
            <span>{article.readTime} min de lectura</span>
            <span>•</span>
            <span>{article.citations.length} referencias</span>
          </div>
        </header>

        {/* Featured Image */}
        {article.featuredImage && (
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
            <img
              src={article.featuredImage}
              alt={article.imageAlt || article.title}
              className="w-full h-auto rounded-lg shadow-lg"
              loading="eager"
            />
          </div>
        )}

        {/* Article Content */}
        <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div
            className="prose prose-lg prose-blue max-w-none
                       prose-headings:font-bold prose-headings:text-gray-900
                       prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-6
                       prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
                       prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline
                       prose-strong:text-gray-900 prose-strong:font-semibold
                       prose-ol:list-decimal prose-ul:list-disc
                       prose-li:text-gray-700 prose-li:mb-2"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* CTA Section */}
          <div className="mt-16 p-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ¿Listo para transformar tu empresa con IA?
            </h3>
            <p className="text-gray-700 mb-6">
              Descubre nuestros programas de capacitación en Inteligencia Artificial
              diseñados para equipos corporativos, desde AI Literacy hasta
              implementación de agentes autónomos.
            </p>
            <a
              href="#contacto"
              className="inline-block px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              Solicitar información
            </a>
          </div>

          {/* Share Section */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <p className="text-gray-600 mb-4">Compartir este artículo:</p>
            <div className="flex space-x-4">
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  article.title
                )}&url=${window.location.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500 transition-colors"
              >
                Twitter
              </a>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}
