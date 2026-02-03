# 📊 Project Overview - AI Research Automation

## 🎯 ¿Qué hace este sistema?

**Genera automáticamente 3 artículos diarios sobre IA empresarial**
- ✅ Con citas reales de papers académicos
- ✅ Optimizados para SEO
- ✅ Publicados automáticamente cada mañana
- ✅ En tu sitio web Lovable Cloud

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────────┐
│                    GITHUB ACTIONS                           │
│  (Corre automáticamente cada día a las 7 AM)               │
│                                                              │
│  1. Busca research papers (APIs gratuitas)                  │
│     ├─ Semantic Scholar (IA/ML papers)                      │
│     ├─ arXiv (Computer Science papers)                      │
│     └─ CrossRef (Papers publicados)                         │
│                                                              │
│  2. Genera artículos con Claude API                         │
│     ├─ Analiza 8-10 papers por artículo                     │
│     ├─ Crea contenido original (1100-1400 palabras)        │
│     └─ Incluye 5-7 citas académicas reales                 │
│                                                              │
│  3. Optimiza para SEO                                       │
│     ├─ Meta tags (title, description, keywords)            │
│     ├─ Open Graph (redes sociales)                         │
│     ├─ Structured Data (JSON-LD)                           │
│     ├─ Genera sitemap.xml                                  │
│     └─ Genera RSS feed                                     │
│                                                              │
│  4. Publica en el sitio                                     │
│     ├─ Guarda artículos en /public/articles/               │
│     ├─ Actualiza metadata                                  │
│     └─ Hace commit y push automático                       │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    LOVABLE CLOUD                            │
│  (Detecta cambios y redeploya automáticamente)             │
│                                                              │
│  ┌─────────────────────────────────────────────────────┐   │
│  │           FRONTEND (React + TypeScript)             │   │
│  │                                                      │   │
│  │  - Lista de artículos con filtros                   │   │
│  │  - Vista individual de artículo                     │   │
│  │  - SEO optimizado con react-helmet                  │   │
│  │  - Responsive design (Tailwind CSS)                 │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                  TUS USUARIOS                               │
│  Leen contenido nuevo cada mañana automáticamente          │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 Estructura de Archivos

```
research-web/
│
├── 📄 README.md              ← Documentación completa
├── 📄 QUICKSTART.md          ← Inicio rápido en 5 minutos
├── 📄 DEPLOYMENT.md          ← Guía de deployment
├── 📄 CUSTOMIZATION.md       ← Guía de personalización
│
├── .github/workflows/
│   └── daily-content.yml     ← GitHub Actions (automatización)
│
├── src/
│   ├── automation/           ← 🤖 Backend (Node.js/TypeScript)
│   │   ├── research-fetcher.ts      ← Busca papers académicos
│   │   ├── content-generator.ts     ← Genera artículos (Claude API)
│   │   ├── article-publisher.ts     ← Publica y SEO
│   │   └── generate-daily-content.ts ← Script principal
│   │
│   ├── components/           ← ⚛️ Frontend (React)
│   │   ├── SEO.tsx                  ← Meta tags y SEO
│   │   └── ArticleCard.tsx          ← Tarjeta de artículo
│   │
│   ├── pages/               
│   │   ├── ArticlesPage.tsx         ← Lista de artículos
│   │   └── ArticlePage.tsx          ← Vista individual
│   │
│   └── types/
│       └── article.ts               ← TypeScript types
│
└── public/
    ├── articles/                    ← Artículos generados (JSON)
    ├── articles-metadata.json       ← Índice de artículos
    ├── sitemap.xml                  ← Sitemap SEO
    └── rss.xml                      ← RSS feed
```

---

## 💰 Costos Estimados

### APIs Gratuitas (sin costo):
- ✅ Semantic Scholar API
- ✅ arXiv API
- ✅ CrossRef API
- ✅ GitHub Actions (2,000 minutos gratis/mes)

### APIs de Pago:
- 💵 **Anthropic Claude API**:
  - 3 artículos/día = ~30k tokens de salida
  - Sonnet 4.5: $15 por 1M tokens salida
  - **Costo estimado: ~$0.45/día = $13.50/mes**

### Hosting:
- 💵 **Lovable Cloud**: Varía según plan
- ✅ **Alternativas gratuitas**: Vercel, Netlify, Cloudflare Pages

**Total estimado: $15-20/mes** (principalmente Claude API)

---

## 🎯 Temas de Artículos (Pre-configurados)

1. **AI Governance and Ethics** - Regulación y ética
2. **Agentic AI** - Sistemas autónomos
3. **AI Skills Gap** - Brecha de habilidades
4. **AI ROI** - Retorno de inversión
5. **Generative AI Enterprise** - IA generativa corporativa
6. **AI Risk & Compliance** - Riesgo y compliance
7. **Small Language Models** - SLMs
8. **Multimodal AI** - IA multimodal
9. **AI Cultural Change** - Cambio organizacional
10. **EU AI Act** - Regulación europea

Cada día se seleccionan 3 temas aleatorios para variedad.

---

## 🚀 Quick Commands

```bash
# Setup inicial
npm install

# Generar contenido (manual)
npm run generate

# Ver sitio localmente
npm run dev

# Build para producción
npm run build
```

---

## 📊 Flujo de Trabajo Típico

### Día 1 (Setup):
1. Clonar repo
2. Instalar dependencias
3. Configurar `.env` con API key
4. Generar primer batch (`npm run generate`)
5. Verificar localmente (`npm run dev`)
6. Subir a GitHub
7. Configurar secrets
8. Conectar con Lovable

### Día 2+ (Automático):
1. ✨ 7:00 AM: GitHub Actions genera 3 artículos nuevos
2. ✨ Lovable detecta cambios y redeploya
3. ✨ Tu sitio tiene contenido nuevo

### Mantenimiento:
- **0 minutos/día**: Todo es automático
- Ocasional: Revisar artículos generados
- Opcional: Ajustar temas o estilos

---

## ✅ Checklist de Funcionalidades

### Content Generation:
- [x] Búsqueda de papers académicos (3 APIs)
- [x] Generación con Claude API
- [x] Citas reales formateadas
- [x] 7-9 puntos por artículo
- [x] Conclusión con CTA
- [x] Referencias completas

### SEO:
- [x] Meta tags (title, description, keywords)
- [x] Open Graph tags
- [x] Twitter cards
- [x] Structured data (JSON-LD)
- [x] Sitemap.xml
- [x] RSS feed
- [x] URLs limpias (slugs)
- [x] Canonical URLs

### Frontend:
- [x] Lista de artículos con filtros
- [x] Vista individual de artículo
- [x] Responsive design
- [x] Breadcrumbs
- [x] Share buttons (Twitter, LinkedIn)
- [x] Reading time
- [x] Loading states

### Automation:
- [x] GitHub Actions workflow
- [x] Ejecución diaria programada
- [x] Ejecución manual disponible
- [x] Auto-commit y push
- [x] Notificaciones (opcional)

---

## 🎨 Personalización Fácil

Todo es personalizable sin tocar React:

### Cambiar temas → `research-fetcher.ts`
### Cambiar estilo → `content-generator.ts` 
### Cambiar colores → `tailwind.config.js`
### Cambiar horario → `.github/workflows/daily-content.yml`
### Cambiar cantidad → `.env` (`ARTICLES_PER_DAY`)

---

## 🆘 ¿Necesitas ayuda?

1. 📖 Lee [README.md](./README.md) para guía completa
2. ⚡ Lee [QUICKSTART.md](./QUICKSTART.md) para inicio rápido
3. 🚀 Lee [DEPLOYMENT.md](./DEPLOYMENT.md) para deployment
4. 🎨 Lee [CUSTOMIZATION.md](./CUSTOMIZATION.md) para personalizar

---

**¡Todo está listo para usar! 🎉**

Solo necesitas:
1. API key de Anthropic
2. 5 minutos para configurar
3. Push a GitHub
4. ¡Contenido nuevo cada mañana automáticamente!
