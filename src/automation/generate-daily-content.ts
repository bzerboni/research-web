#!/usr/bin/env node
/**
 * Script principal: Generación automática diaria de contenido
 * Ejecutar: npm run generate
 */

import 'dotenv/config';
import { searchResearch, RESEARCH_TOPICS } from './research-fetcher.js';
import { generateMultipleArticles } from './content-generator.js';
import { publishAll } from './article-publisher.js';

// Validar configuración
function validateConfig() {
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('❌ Error: ANTHROPIC_API_KEY no configurada');
    console.error('Configura tu API key en el archivo .env');
    process.exit(1);
  }
}

// Seleccionar topics aleatorios para variedad
function selectRandomTopics(count: number = 3) {
  const shuffled = [...RESEARCH_TOPICS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Script principal
async function main() {
  console.log('🚀 Iniciando generación de contenido diario...\n');
  console.log(`📅 Fecha: ${new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })}\n`);

  validateConfig();

  const articlesPerDay = parseInt(process.env.ARTICLES_PER_DAY || '3');
  const selectedTopics = selectRandomTopics(articlesPerDay);

  console.log('📚 Topics seleccionados:');
  selectedTopics.forEach((t, i) => {
    console.log(`  ${i + 1}. ${t.topic}`);
  });
  console.log('');

  try {
    // PASO 1: Buscar research papers para cada topic
    console.log('🔍 PASO 1: Buscando research papers...\n');
    const topicsWithPapers = await Promise.all(
      selectedTopics.map(async (topicConfig) => {
        const papers = await searchResearch({
          keywords: topicConfig.keywords,
          minYear: 2023,
          limit: 8,
        });

        if (papers.length === 0) {
          console.warn(`⚠️  No se encontraron papers para: ${topicConfig.topic}`);
        }

        return {
          topic: topicConfig.topic,
          papers,
        };
      })
    );

    // Filtrar topics sin papers
    const validTopics = topicsWithPapers.filter((t) => t.papers.length >= 3);

    if (validTopics.length < articlesPerDay) {
      console.warn(`⚠️  Solo ${validTopics.length} topics tienen suficientes papers`);
    }

    // PASO 2: Generar artículos con Claude API
    console.log('\n✍️  PASO 2: Generando artículos con Claude API...\n');
    const articles = await generateMultipleArticles(validTopics, articlesPerDay);

    if (articles.length === 0) {
      throw new Error('No se generaron artículos');
    }

    console.log(`\n✅ ${articles.length} artículos generados exitosamente`);

    // PASO 3: Publicar artículos
    console.log('\n📤 PASO 3: Publicando artículos...\n');
    await publishAll(articles);

    // Resumen final
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✅ GENERACIÓN COMPLETADA EXITOSAMENTE\n');
    console.log('Artículos generados:');
    articles.forEach((article, i) => {
      console.log(`  ${i + 1}. ${article.title}`);
      console.log(`     Slug: ${article.slug}`);
      console.log(`     Tiempo de lectura: ${article.readTime} min`);
      console.log(`     Citas: ${article.citations.length} papers`);
      console.log('');
    });
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Notificación (opcional)
    if (process.env.NOTIFICATION_WEBHOOK_URL) {
      await sendNotification(articles);
    }

  } catch (error) {
    console.error('❌ Error durante la generación:', error);
    process.exit(1);
  }
}

// Enviar notificación a Slack/Discord (opcional)
async function sendNotification(articles: any[]) {
  try {
    const message = {
      text: `🎉 Nuevos artículos publicados: ${articles.length}`,
      blocks: articles.map((a) => ({
        type: 'section',
        text: {
          type: 'mrkdwn',
          text: `*${a.title}*\n${a.subtitle}\n<${process.env.SITE_URL}/articulo/${a.slug}|Leer artículo>`,
        },
      })),
    };

    await fetch(process.env.NOTIFICATION_WEBHOOK_URL!, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    });
  } catch (error) {
    console.warn('⚠️  No se pudo enviar notificación:', error);
  }
}

// Ejecutar
main().catch((error) => {
  console.error('❌ Error fatal:', error);
  process.exit(1);
});
