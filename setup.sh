#!/bin/bash
# Setup script para inicializar el proyecto rápidamente

echo "🚀 Iniciando setup de AI Research Automation..."
echo ""

# Verificar Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instala Node.js 20+ primero."
    exit 1
fi

echo "✅ Node.js $(node -v) detectado"
echo ""

# Instalar dependencias
echo "📦 Instalando dependencias..."
npm install

# Crear .env si no existe
if [ ! -f .env ]; then
    echo ""
    echo "📝 Creando archivo .env..."
    cp .env.example .env
    echo "⚠️  IMPORTANTE: Edita .env y agrega tu ANTHROPIC_API_KEY"
else
    echo "✅ Archivo .env ya existe"
fi

# Crear directorios necesarios
echo ""
echo "📁 Creando estructura de directorios..."
mkdir -p public/articles

# Crear metadata vacía inicial
if [ ! -f public/articles-metadata.json ]; then
    echo "[]" > public/articles-metadata.json
    echo "✅ Metadata inicial creada"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅ Setup completado!"
echo ""
echo "📋 Próximos pasos:"
echo ""
echo "1. Edita .env y agrega tu ANTHROPIC_API_KEY"
echo "   Obtén tu key en: https://console.anthropic.com/"
echo ""
echo "2. Genera tu primer batch de artículos:"
echo "   npm run generate"
echo ""
echo "3. Inicia el servidor de desarrollo:"
echo "   npm run dev"
echo ""
echo "4. Abre http://localhost:3000 en tu navegador"
echo ""
echo "📚 Lee README.md para más información"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
