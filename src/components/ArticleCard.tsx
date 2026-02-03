/**
 * ArticleCard - Tarjeta de artículo para listado
 */

import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface ArticleCardProps {
  slug: string;
  title: string;
  subtitle: string;
  publishDate: string;
  readTime: number;
  category: string;
  featuredImage?: string;
  imageAlt?: string;
}

export function ArticleCard({
  slug,
  title,
  subtitle,
  publishDate,
  readTime,
  category,
  featuredImage,
  imageAlt,
}: ArticleCardProps) {
  return (
    <article className="article-card group">
      <Link
        to={`/articulo/${slug}`}
        className="block rounded-lg border border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all duration-300 bg-white overflow-hidden"
      >
        {/* Featured Image */}
        {featuredImage && (
          <div className="relative h-48 overflow-hidden">
            <img
              src={featuredImage}
              alt={imageAlt || title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        )}

        <div className="p-6">
          {/* Category Badge */}
          <div className="mb-3">
            <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-600 bg-blue-100 rounded-full">
              {category}
            </span>
          </div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
            {title}
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 mb-4 line-clamp-2">
            {subtitle}
          </p>

          {/* Metadata */}
          <div className="flex items-center text-sm text-gray-500 space-x-4">
            <time dateTime={publishDate}>
              {format(new Date(publishDate), "d 'de' MMMM, yyyy", { locale: es })}
            </time>
            <span>•</span>
            <span>{readTime} min de lectura</span>
          </div>

          {/* Read More Link */}
          <div className="mt-4 inline-flex items-center text-blue-600 font-semibold group-hover:translate-x-1 transition-transform">
            Leer artículo
            <svg
              className="w-5 h-5 ml-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
      </Link>
    </article>
  );
}
