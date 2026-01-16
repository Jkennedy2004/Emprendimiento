#!/bin/bash

# Script de configuración automática para LAMORE Boutique
# Ejecuta: bash setup.sh

echo "🏪 Configurando LAMORE Boutique..."
echo "=================================="

# Verificar si existe .env
if [ ! -f ".env" ]; then
    echo "📋 Copiando archivo de configuración..."
    cp .env.example .env
    echo "✅ Archivo .env creado desde .env.example"
else
    echo "⚠️  El archivo .env ya existe"
fi

echo ""
echo "🔧 CONFIGURACIÓN REQUERIDA"
echo "=========================="
echo ""
echo "Ahora necesitas editar el archivo .env con tus datos:"
echo ""
echo "1. 🔑 Configura Supabase:"
echo "   - Ve a https://supabase.com"
echo "   - Crea un proyecto"
echo "   - Obtén URL y clave anon"
echo "   - Crea bucket 'product-images'"
echo ""
echo "2. 📱 Configura WhatsApp:"
echo "   - Cambia REACT_APP_WHATSAPP_NUMBER"
echo "   - Formato: código país + número (ej: 5491234567890)"
echo ""
echo "3. 🏪 Personaliza tu tienda:"
echo "   - REACT_APP_STORE_NAME: Nombre de tu boutique"
echo "   - REACT_APP_STORE_EMAIL: Tu email de contacto"
echo "   - REACT_APP_INSTAGRAM_USER: Tu usuario de Instagram"
echo ""

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado"
    echo "   Descárgalo desde: https://nodejs.org"
    exit 1
fi

# Verificar si npm está instalado
if ! command -v npm &> /dev/null; then
    echo "❌ npm no está instalado"
    exit 1
fi

echo "📦 Instalando dependencias..."
npm install

echo ""
echo "🎉 ¡CONFIGURACIÓN COMPLETADA!"
echo "=========================="
echo ""
echo "Próximos pasos:"
echo "1. Edita el archivo .env con tus credenciales"
echo "2. Ejecuta: npm start"
echo "3. Ve a http://localhost:3000"
echo "4. Panel admin en: http://localhost:3000/admin"
echo ""
echo "📖 Lee README-ADMIN.md para más detalles"
echo ""