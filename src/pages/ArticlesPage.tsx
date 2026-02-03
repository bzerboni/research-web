/**
 * ArticlesPage - Lista de todos los artículos
 */

import { useState, useEffect } from 'react';
import { SEO } from '../components/SEO';
import { ArticleCard } from '../components/ArticleCard';

interface ArticleMetadata {
  slug: string;
  title: string;
  subtitle: string;
  publishDate: string;
  readTime: number;
  category: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
}

export function ArticlesPage() {
  const [articles, setArticles] = useState<ArticleMetadata[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    // Cargar metadata de artículos
    fetch('/articles-metadata.json')
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error loading articles:', error);
        setLoading(false);
      });
  }, []);

  const categories = ['all', ...new Set(articles.map((a) => a.category))];
  const filteredArticles = filter === 'all'
    ? articles
    : articles.filter((a) => a.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando artículos...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title="Insights sobre IA Empresarial"
        description="Artículos, análisis y estudios sobre Inteligencia Artificial aplicada a empresas, capacitación corporativa y transformación digital."
        keywords={['IA empresarial', 'capacitación IA', 'transformación digital', 'AI literacy']}
        type="website"
        url="/"
      />

      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Insights sobre IA Empresarial
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl">
              Análisis diarios, estudios y tendencias sobre Inteligencia Artificial
              aplicada a empresas, respaldados por investigación académica.
            </p>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Filters */}
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                  filter === cat
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {cat === 'all' ? 'Todos' : cat}
              </button>
            ))}
          </div>

          {/* Articles Grid */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                No hay artículos disponibles en esta categoría.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <ArticleCard key={article.slug} {...article} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
