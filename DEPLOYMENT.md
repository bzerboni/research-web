# 🚀 Guía de Deployment

## 📦 Deploy a Lovable Cloud

### Opción 1: Desde Lovable Dashboard (Recomendado)

1. **Inicializa Git**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: AI Research Automation"
   ```

2. **Sube a GitHub**:
   ```bash
   # Crea un repo en github.com primero
   git remote add origin https://github.com/tu-usuario/tu-repo.git
   git branch -M main
   git push -u origin main
   ```

3. **Conecta con Lovable**:
   - Ve a [lovable.dev](https://lovable.dev)
   - Click en "New Project"
   - Selecciona "Import from GitHub"
   - Elige tu repositorio
   - Lovable detectará automáticamente Vite/React

4. **Configura Variables de Entorno en Lovable**:
   - En tu proyecto Lovable → Settings → Environment Variables
   - Agrega:
     ```
     VITE_SITE_NAME=Tu Nombre de Sitio
     VITE_SITE_URL=https://tu-proyecto.lovable.app
     VITE_COMPANY_NAME=Tu Empresa
     ```
   - **IMPORTANTE**: No agregues `ANTHROPIC_API_KEY` aquí (solo se usa en GitHub Actions)

5. **Deploy**:
   - Lovable deployeará automáticamente
   - URL: `https://tu-proyecto.lovable.app`

### Opción 2: Deploy con CLI

```bash
# Build local
npm run build

# El directorio /dist contiene tu sitio estático
# Súbelo a Lovable o cualquier host
```

## 🤖 Configurar Automatización en GitHub

### 1. Verificar GitHub Actions está habilitado
- Repositorio → Settings → Actions → General
- Asegúrate que "Allow all actions" esté seleccionado

### 2. Agregar Secrets
- Repositorio → Settings → Secrets and variables → Actions
- Click "New repository secret" para cada uno:

| Secret Name | Valor | ¿Requerido? |
|------------|-------|-------------|
| `ANTHROPIC_API_KEY` | Tu API key de Claude | ✅ Sí |
| `SITE_URL` | https://tu-proyecto.lovable.app | ✅ Sí |
| `SITE_NAME` | Tu Nombre de Sitio | ⚪ Opcional |
| `COMPANY_NAME` | Tu Empresa | ⚪ Opcional |
| `SEMANTIC_SCHOLAR_API_KEY` | API key opcional | ⚪ Opcional |
| `NOTIFICATION_WEBHOOK_URL` | Webhook Slack/Discord | ⚪ Opcional |

### 3. Probar Workflow Manualmente
- Ve a Actions tab en tu repo
- Selecciona "Daily Content Generation"
- Click "Run workflow" → "Run workflow"
- Espera 3-5 minutos
- Verifica que se crearon archivos en `public/articles/`

### 4. Automatización Diaria
- El workflow se ejecutará automáticamente cada día a las 7:00 AM (hora Argentina)
- Para cambiar el horario, edita `.github/workflows/daily-content.yml`

## 🔄 Workflow de Contenido

### Cada Mañana (Automático):
1. GitHub Actions ejecuta `npm run generate`
2. Se generan 3 artículos nuevos con research real
3. Se actualizan metadata, sitemap y RSS
4. Se hace commit y push automático
5. Lovable detecta el push y redeploya automáticamente
6. ¡Tu sitio tiene contenido nuevo!

### Manual (cuando quieras):
```bash
# Local
npm run generate
git add .
git commit -m "Nuevos artículos"
git push

# O desde GitHub Actions → Run workflow
```

## 🌐 Deploy a Otros Servicios

### Vercel
```bash
npm install -g vercel
vercel
```

Configura variables de entorno en Vercel dashboard.

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

### AWS Amplify
1. Conecta tu repo de GitHub
2. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
3. Agrega variables de entorno

### Cloudflare Pages
1. Conecta tu repo de GitHub
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

## 🔐 Seguridad

### ⚠️ IMPORTANTE - Nunca expongas estas keys al frontend:
- `ANTHROPIC_API_KEY`: Solo para GitHub Actions (backend)
- `SEMANTIC_SCHOLAR_API_KEY`: Solo para GitHub Actions (backend)

### ✅ Variables seguras para frontend (con prefijo VITE_):
- `VITE_SITE_URL`
- `VITE_SITE_NAME`
- `VITE_COMPANY_NAME`

## 📊 Monitoreo

### Verificar que todo funciona:

1. **GitHub Actions**:
   - Ve a Actions tab → Daily Content Generation
   - Verifica que las últimas ejecuciones son ✅ exitosas

2. **Artículos generados**:
   ```bash
   ls public/articles/
   ```
   Deberías ver archivos `.json`

3. **Metadata actualizada**:
   ```bash
   cat public/articles-metadata.json
   ```
   Debería tener una lista de artículos

4. **Sitemap y RSS**:
   ```bash
   ls public/sitemap.xml public/rss.xml
   ```

## 🐛 Troubleshooting Deploy

### Error: "ANTHROPIC_API_KEY no configurada"
- Verifica que el secret está agregado en GitHub
- Nombre exacto: `ANTHROPIC_API_KEY` (case-sensitive)

### El sitio no muestra artículos
- Ejecuta `npm run generate` localmente primero
- Haz commit y push de los archivos en `public/articles/`
- Verifica que `public/articles-metadata.json` existe

### GitHub Actions falla
- Verifica logs en Actions tab
- Común: Rate limit de APIs (espera 1 hora y reintenta)
- Verifica que todas las dependencias se instalaron

### Deploy tarda mucho en Lovable
- El deploy puede tardar 2-5 minutos
- Verifica en el dashboard de Lovable el progreso

## 🎯 Checklist de Deploy Completo

- [ ] Código subido a GitHub
- [ ] Secrets configurados en GitHub
- [ ] Workflow ejecutado exitosamente al menos 1 vez
- [ ] Proyecto conectado en Lovable
- [ ] Variables de entorno configuradas en Lovable
- [ ] Sitio accesible en la URL de Lovable
- [ ] Al menos 3 artículos visibles
- [ ] Sitemap.xml accesible en `/sitemap.xml`
- [ ] RSS feed accesible en `/rss.xml`

---

**¿Necesitas ayuda?**
- Revisa logs de GitHub Actions para errores específicos
- Verifica la consola del navegador (F12) para errores frontend
