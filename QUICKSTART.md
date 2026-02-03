# ⚡ Quickstart Guide

**¡Empieza en 5 minutos!**

## 1️⃣ Instalar Dependencias

```bash
npm install
```

## 2️⃣ Configurar API Key

```bash
# Copia el archivo de ejemplo
cp .env.example .env

# Edita .env y agrega tu key:
# ANTHROPIC_API_KEY=sk-ant-your-key-here
```

🔑 **Obtén tu API key**: [console.anthropic.com](https://console.anthropic.com/)

## 3️⃣ Generar Primer Contenido

```bash
npm run generate
```

Esto creará 3 artículos con research real. Toma ~3-5 minutos.

## 4️⃣ Ver tu Sitio

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000)

## 5️⃣ Automatizar (GitHub)

1. Sube a GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/tu-usuario/tu-repo.git
   git push -u origin main
   ```

2. Configura secret:
   - Repositorio → Settings → Secrets → Actions
   - Agrega: `ANTHROPIC_API_KEY` con tu key

3. ¡Listo! Se ejecutará automáticamente cada día a las 7 AM.

---

**Ejecutar manualmente en GitHub**:
- Ve a Actions → Daily Content Generation → Run workflow

**¿Problemas?** Revisa [README.md](./README.md) sección Troubleshooting
