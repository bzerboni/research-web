# 🎨 Guía de Personalización

## 🎯 Personalizar Topics de Research

Edita [src/automation/research-fetcher.ts](src/automation/research-fetcher.ts):

```typescript
export const RESEARCH_TOPICS = [
  {
    topic: 'Nombre del Topic',
    keywords: ['keyword1', 'keyword2', 'keyword3'],
  },
  // Agrega más topics...
];
```

**Ejemplo para tu nicho**:
```typescript
{
  topic: 'AI Training ROI',
  keywords: ['AI training ROI', 'upskilling return investment', 'AI skills business value'],
}
```

## ✍️ Personalizar Estilo de Artículos

Edita el prompt en [src/automation/content-generator.ts](src/automation/content-generator.ts) función `buildPrompt()`:

### Cambiar tono:
```typescript
// Línea ~95
"Tono: Autoritario pero accesible, urgente pero no alarmista"

// Cambia a:
"Tono: Conversacional y cercano, educativo"
// o
"Tono: Técnico y detallado, para especialistas"
```

### Cambiar estructura:
```typescript
// Línea ~83
"Cuerpo: 7-9 puntos numerados"

// Cambia a:
"Cuerpo: 5-6 puntos numerados con más profundidad"
```

### Cambiar longitud:
```typescript
// Línea ~105
"Longitud: 1100-1400 palabras"

// Cambia a:
"Longitud: 800-1000 palabras"  // Más corto
// o
"Longitud: 1500-2000 palabras"  // Más largo
```

## 🏢 Personalizar Información de Empresa

En [.env](.env):

```env
SITE_NAME=Tu Nombre de Empresa
COMPANY_NAME=Tu Empresa S.A.
SITE_URL=https://tu-dominio.com
```

## 🎨 Personalizar Colores y Diseño

### Colores principales
Edita [tailwind.config.js](tailwind.config.js):

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        50: '#eff6ff',
        // ... tus colores
        600: '#2563eb',  // Color principal
      },
    },
  },
}
```

Luego reemplaza `blue-600`, `blue-700` en los componentes con `primary-600`, etc.

### Fuentes
Edita [src/index.css](src/index.css):

```css
@layer base {
  body {
    font-family: 'Tu Fuente', system-ui, sans-serif;
  }
}
```

Agrega en [index.html](index.html):
```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet">
```

## 📧 Personalizar CTA (Call to Action)

Edita [src/pages/ArticlePage.tsx](src/pages/ArticlePage.tsx), busca "CTA Section":

```tsx
<h3>Tu título personalizado</h3>
<p>Tu mensaje personalizado</p>
<a href="tu-link">Tu botón personalizado</a>
```

## 📅 Cambiar Horario de Generación

Edita [.github/workflows/daily-content.yml](.github/workflows/daily-content.yml):

```yaml
schedule:
  - cron: '0 10 * * *'  # 10 AM UTC = 7 AM Argentina
```

Cambia el horario (formato: `'minuto hora * * *'`):
- `'0 14 * * *'` = 11 AM Argentina (14 UTC)
- `'30 9 * * *'` = 6:30 AM Argentina (9:30 UTC)

Usa [crontab.guru](https://crontab.guru/) para ayuda.

## 🔢 Cambiar Cantidad de Artículos

En [.env](.env):

```env
ARTICLES_PER_DAY=3  # Cambia a 2, 4, 5, etc.
```

**Nota**: Más artículos = más costo de API Claude.

## 🌐 Agregar Idiomas

Para contenido en inglés, edita el prompt en `content-generator.ts`:

```typescript
// Agrega al prompt:
"IMPORTANTE: Genera todo el contenido en INGLÉS."
```

Para multi-idioma, necesitarás:
1. Generar versiones en ambos idiomas
2. Agregar selector de idioma en el frontend
3. Mantener metadata separada por idioma

## 🔗 Personalizar URLs

Las URLs se generan automáticamente desde los títulos. Para cambiar el formato, edita [src/automation/content-generator.ts](src/automation/content-generator.ts):

```typescript
// Línea ~180
const slug = data.title
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');
```

## 📊 Agregar Analytics

Agrega tu código de tracking en [index.html](index.html):

```html
<head>
  <!-- ... -->

  <!-- Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'GA_MEASUREMENT_ID');
  </script>
</head>
```

## 🔔 Agregar Notificaciones

Para recibir notificaciones cuando se genere contenido:

### Slack
1. Crea un webhook: [api.slack.com/messaging/webhooks](https://api.slack.com/messaging/webhooks)
2. Agrega a `.env`:
   ```env
   NOTIFICATION_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL
   ```

### Discord
1. Settings de tu canal → Integrations → Webhooks
2. Copia URL y agrégala igual que Slack

## 🎭 Cambiar Estructura de Artículos

Para cambiar la estructura HTML de los artículos, edita [src/automation/content-generator.ts](src/automation/content-generator.ts) función `buildHTMLContent()`.

Ejemplo: Agregar una sección de "Key Takeaways":

```typescript
const keyTakeaways = `
  <section class="key-takeaways">
    <h2>Key Takeaways</h2>
    <ul>
      ${data.points.slice(0, 3).map(p => `<li>${p.title}</li>`).join('\n')}
    </ul>
  </section>
`;

return `
  <article>
    ${keyTakeaways}
    <!-- resto del contenido -->
  </article>
`;
```

## 🖼️ Agregar Imágenes

Para agregar imágenes a los artículos:

1. Usa una API de imágenes (Unsplash, Pexels)
2. Genera prompts para DALL-E
3. Usa placeholders con URLs dinámicas

Ejemplo con Unsplash:
```typescript
const imageUrl = `https://source.unsplash.com/featured/?artificial-intelligence,business`;
```

---

**¿Necesitas más personalización?**
- Revisa el código en `src/automation/` (backend)
- Revisa componentes en `src/components/` y `src/pages/` (frontend)
- Todos los archivos están bien comentados 🎯
