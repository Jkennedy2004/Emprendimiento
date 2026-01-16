@echo off
echo 🏪 Configurando LAMORE Boutique...
echo ==================================
echo.

REM Verificar si existe .env
if not exist ".env" (
    echo 📋 Copiando archivo de configuración...
    copy .env.example .env
    echo ✅ Archivo .env creado desde .env.example
) else (
    echo ⚠️  El archivo .env ya existe
)

echo.
echo 🔧 CONFIGURACIÓN REQUERIDA
echo ==========================
echo.
echo Ahora necesitas editar el archivo .env con tus datos:
echo.
echo 1. 🔑 Configura Supabase:
echo    - Ve a https://supabase.com
echo    - Crea un proyecto
echo    - Obtén URL y clave anon
echo    - Crea bucket 'product-images'
echo.
echo 2. 📱 Configura WhatsApp:
echo    - Cambia REACT_APP_WHATSAPP_NUMBER
echo    - Formato: código país + número (ej: 5491234567890)
echo.
echo 3. 🏪 Personaliza tu tienda:
echo    - REACT_APP_STORE_NAME: Nombre de tu boutique
echo    - REACT_APP_STORE_EMAIL: Tu email de contacto
echo    - REACT_APP_INSTAGRAM_USER: Tu usuario de Instagram
echo.

REM Verificar si Node.js está instalado
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js no está instalado
    echo    Descárgalo desde: https://nodejs.org
    pause
    exit /b 1
)

REM Verificar si npm está instalado
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ npm no está instalado
    pause
    exit /b 1
)

echo 📦 Instalando dependencias...
npm install

echo.
echo 🎉 ¡CONFIGURACIÓN COMPLETADA!
echo ============================
echo.
echo Próximos pasos:
echo 1. Edita el archivo .env con tus credenciales
echo 2. Ejecuta: npm start
echo 3. Ve a http://localhost:3000
echo 4. Panel admin en: http://localhost:3000/admin
echo.
echo 📖 Lee README-ADMIN.md para más detalles
echo.
pause