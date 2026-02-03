# 🤖 AI Research Automation System

Sistema automatizado de generación de contenido empresarial sobre IA con **citas reales** de research académico. Genera automáticamente 3 artículos diarios optimizados para SEO, respaldados por papers de Semantic Scholar, arXiv y CrossRef.

## ✨ Características

- 🔬 **Research Real**: Busca y cita papers académicos de Semantic Scholar, arXiv y CrossRef
- 🤖 **Generación Inteligente**: Usa Claude API para crear artículos de alto valor
- 📅 **Automatización Diaria**: GitHub Actions ejecuta la generación cada mañana
- 🎯 **SEO Optimizado**: Meta tags, Open Graph, structured data (JSON-LD), sitemap y RSS
- ⚛️ **Frontend React**: Interfaz moderna con React, TypeScript y Tailwind CSS
- 📱 **Responsive**: Diseño adaptable a todos los dispositivos
- 🔗 **URLs Limpias**: Slugs amigables para SEO

## 📋 Requisitos Previos

- Node.js 20+
- npm o yarn
- Cuenta de Anthropic (API key para Claude)
- Repositorio en GitHub (para automatización)

## 🚀 Instalación Rápida

### 1. Clonar e Instalar

```bash
# Instalar dependencias
npm install

# Copiar configuración de ejemplo
cp .env.example .env
```

### 2. Configurar Variables de Entorno

Edita el archivo `.env` con tus credenciales:

```env
# REQUERIDO: Tu API key de Anthropic
ANTHROPIC_API_KEY=sk-ant-your-key-here

# OPCIONAL: Para rate limits más altos
SEMANTIC_SCHOLAR_API_KEY=your_optional_key

# Configuración del sitio
SITE_URL=https://your-site.lovable.app
SITE_NAME=AI Training Insights
COMPANY_NAME=Tu Empresa

# Número de artículos por día
ARTICLES_PER_DAY=3

# OPCIONAL: Notificaciones
NOTIFICATION_WEBHOOK_URL=https://hooks.slack.com/...
```

### 3. Obtener tu API Key de Anthropic

1. Ve a [console.anthropic.com](https://console.anthropic.com/)
2. Crea una cuenta o inicia sesión
3. Ve a "API Keys" y crea una nueva key
4. Copia la key y pégala en `.env`

### 4. Generar Contenido (Primera Vez)

```bash
# Generar 3 artículos inmediatamente
npm run generate
```

Esto creará:
- ✅ Artículos en `public/articles/*.json`
- ✅ Metadata en `public/articles-metadata.json`
- ✅ Sitemap en `public/sitemap.xml`
- ✅ RSS feed en `public/rss.xml`

### 5. Ver el Sitio Localmente

```bash
# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🤖 Configurar Automatización Diaria

### GitHub Actions (Recomendado)

1. **Sube tu código a GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/tu-repo.git
   git push -u origin main
   ```

2. **Configura Secrets en GitHub**:
   - Ve a tu repositorio → Settings → Secrets and variables → Actions
   - Agrega estos secrets:
     - `ANTHROPIC_API_KEY`: Tu API key de Claude
     - `SEMANTIC_SCHOLAR_API_KEY`: (Opcional)
     - `SITE_URL`: URL de tu sitio
     - `SITE_NAME`: Nombre de tu sitio
     - `COMPANY_NAME`: Nombre de tu empresa
     - `NOTIFICATION_WEBHOOK_URL`: (Opcional) Webhook de Slack/Discord

3. **La automatización ya está configurada**:
   - El workflow en `.github/workflows/daily-content.yml` se ejecutará:
     - ⏰ Cada día a las 7:00 AM (hora Argentina)
     - 🔘 Manualmente desde la pestaña "Actions" en GitHub

4. **Verificar ejecución manual**:
   - Ve a la pestaña "Actions" en tu repositorio
   - Selecciona "Daily Content Generation"
   - Click en "Run workflow" para probar

## 📁 Estructura del Proyecto

```
research-web/
├── .github/
│   └── workflows/
│       └── daily-content.yml      # Automatización GitHub Actions
├── src/
│   ├── automation/
│   │   ├── research-fetcher.ts    # Búsqueda de papers académicos
│   │   ├── content-generator.ts   # Generación con Claude API
│   │   ├── article-publisher.ts   # Publicación y SEO
│   │   └── generate-daily-content.ts  # Script principal
│   ├── components/
│   │   ├── SEO.tsx                # Componente de meta tags
│   │   └── ArticleCard.tsx        # Tarjeta de artículo
│   ├── pages/
│   │   ├── ArticlesPage.tsx       # Lista de artículos
│   │   └── ArticlePage.tsx        # Vista individual
│   ├── App.tsx                    # Routing
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Estilos globales
├── public/
│   ├── articles/                  # Artículos generados (JSON)
│   ├── articles-metadata.json     # Índice de artículos
│   ├── sitemap.xml               # Sitemap para SEO
│   └── rss.xml                   # RSS feed
└── package.json
```

## 🎨 Personalización

### Temas de Research

Edita los temas en `src/automation/research-fetcher.ts`:

```typescript
export const RESEARCH_TOPICS = [
  {
    topic: 'Tu Tema Custom',
    keywords: ['keyword1', 'keyword2', 'keyword3'],
  },
  // ... más temas
];
```

### Estilo del Contenido

Modifica el prompt en `src/automation/content-generator.ts` función `buildPrompt()` para cambiar:
- Tono y estilo
- Estructura de artículos
- Longitud
- Tipo de CTA

### Diseño Frontend

- Colores: Edita `tailwind.config.js`
- Layout: Modifica componentes en `src/components/` y `src/pages/`
- Estilos: Edita `src/index.css`

## 🌐 Deploy a Lovable Cloud

### Opción 1: Deploy desde Lovable Editor

1. Ve a [lovable.dev](https://lovable.dev)
2. Crea un nuevo proyecto
3. Importa tu código desde GitHub
4. Configura las variables de entorno en Lovable
5. Deploy automático

### Opción 2: Deploy con GitHub Integration

1. Conecta tu repositorio de GitHub con Lovable
2. Cada push a `main` disparará un nuevo deploy
3. Los artículos generados diariamente se deployarán automáticamente

### Opción 3: Deploy Manual

```bash
# Build para producción
npm run build

# Los archivos estarán en /dist
# Sube /dist a tu hosting favorito
```

## 🔧 Comandos Disponibles

```bash
# Desarrollo
npm run dev          # Servidor local (puerto 3000)

# Generación de contenido
npm run generate     # Genera 3 artículos inmediatamente

# Build
npm run build        # Build para producción
npm run preview      # Preview del build local

# Testing (opcional)
npm run test         # Ejecuta tests
```

## 📊 Cómo Funciona

1. **Búsqueda de Research** (`research-fetcher.ts`):
   - Selecciona 3 temas aleatorios de `RESEARCH_TOPICS`
   - Busca papers en Semantic Scholar, arXiv y CrossRef
   - Filtra por año (2023+) y relevancia
   - Retorna top 8-10 papers por tema

2. **Generación de Contenido** (`content-generator.ts`):
   - Envía papers a Claude API
   - Claude genera artículo siguiendo estructura específica
   - Incluye citas reales con formato [1], [2], etc.
   - Extrae keywords y meta description para SEO

3. **Publicación** (`article-publisher.ts`):
   - Guarda artículos como JSON en `/public/articles/`
   - Actualiza metadata global
   - Genera sitemap.xml
   - Genera RSS feed

4. **Frontend** (React):
   - Lee metadata y artículos desde `/public/`
   - Renderiza con componentes React
   - Optimización SEO con react-helmet-async
   - Routing con react-router-dom

## 🎯 Características SEO

- ✅ **Meta Tags**: Title, description, keywords
- ✅ **Open Graph**: Para compartir en redes sociales
- ✅ **Twitter Cards**: Preview optimizado para Twitter
- ✅ **Structured Data**: JSON-LD para Google Rich Results
- ✅ **Sitemap XML**: Generado automáticamente
- ✅ **RSS Feed**: Para suscriptores
- ✅ **URLs Limpias**: Slugs amigables (ej: `/articulo/7-errores-ia-2026`)
- ✅ **Canonical URLs**: Evita contenido duplicado
- ✅ **Semantic HTML**: Headings jerárquicos, article tags

## 🐛 Troubleshooting

### Error: "ANTHROPIC_API_KEY no configurada"
- Verifica que `.env` existe y tiene la key correcta
- Reinicia el terminal después de editar `.env`

### Error: "No se encontraron papers"
- Verifica tu conexión a internet
- Las APIs pueden tener rate limits (espera unos minutos)
- Intenta con keywords más generales

### Error al desplegar en Lovable
- Asegúrate de tener `public/articles-metadata.json` con al menos `[]`
- Verifica que las variables de entorno estén configuradas en Lovable

### Los artículos no se muestran
- Verifica que `public/articles-metadata.json` existe
- Ejecuta `npm run generate` al menos una vez
- Revisa la consola del navegador para errores

## 📝 Próximos Pasos

1. **Genera tu primer batch de artículos**:
   ```bash
   npm run generate
   ```

2. **Revisa los artículos generados**:
   - Ve a `public/articles/` para ver los JSON
   - Ejecuta `npm run dev` para verlos en el navegador

3. **Configura GitHub Actions**:
   - Sube a GitHub
   - Agrega secrets
   - Espera la primera ejecución automática mañana

4. **Personaliza para tu marca**:
   - Cambia colores y logos
   - Ajusta el tono del prompt
   - Agrega tus propios temas de research

## 🤝 Soporte

Si tienes problemas:
1. Revisa la sección Troubleshooting
2. Verifica los logs de GitHub Actions
3. Revisa la consola del navegador (F12)
4. Abre un issue en el repositorio

## 📄 Licencia

MIT License - Libre para uso comercial y personal.

---

**¡Listo!** 🎉 Ahora tienes un sistema completo de generación automática de contenido respaldado por research real. Cada mañana tendrás 3 nuevos artículos profesionales en tu sitio.
