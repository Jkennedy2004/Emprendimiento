# 🏪 Sistema de Administración - LAMORE Boutique

Sistema completo de administración para gestionar tu tienda de productos personalizados con integración a Supabase para almacenamiento de imágenes.

## 🚀 Configuración Inicial

### 1. Configurar Supabase (Almacenamiento de Imágenes)

#### Paso 1: Crear cuenta en Supabase
1. Ve a [supabase.com](https://supabase.com)
2. Crea una cuenta gratuita
3. Crea un nuevo proyecto

#### Paso 2: Configurar Storage
1. En tu panel de Supabase, ve a **Storage**
2. Crea un nuevo bucket llamado `product-images`
3. Configura el bucket como **público** para que las imágenes sean accesibles

#### Paso 3: Obtener credenciales
1. Ve a **Settings** → **API**
2. Copia tu **Project URL**
3. Copia tu **anon public key**

#### Paso 4: Configurar en el proyecto
1. Copia el archivo `.env.example` y renómbralo a `.env`
2. Abre el archivo `.env` y completa tus credenciales:
```bash
# Configuración de Supabase
REACT_APP_SUPABASE_URL=https://tu-proyecto.supabase.co
REACT_APP_SUPABASE_ANON_KEY=tu_clave_anon_aqui
REACT_APP_SUPABASE_BUCKET=product-images
```

### 2. Configurar WhatsApp Business

1. En el archivo `.env`, configura tu número de WhatsApp:
```bash
# Configuración de WhatsApp (código de país + número sin espacios)
REACT_APP_WHATSAPP_NUMBER=5491234567890
```

### 3. Configurar Información de la Tienda

1. En el archivo `.env`, personaliza la información de tu tienda:
```bash
# Información de la tienda
REACT_APP_STORE_NAME=Mi Boutique
REACT_APP_STORE_TAGLINE=Productos únicos y personalizados
REACT_APP_STORE_EMAIL=info@miboutique.com
REACT_APP_STORE_ADDRESS=Mi dirección
REACT_APP_STORE_CITY=Mi ciudad

# Redes sociales (solo nombre de usuario, sin @ ni URLs)
REACT_APP_INSTAGRAM_USER=miboutique
REACT_APP_FACEBOOK_USER=MiBoutique
REACT_APP_TIKTOK_USER=miboutique
```

## 📱 Cómo Usar el Sistema

### Panel de Administración (`/admin`)

#### Dashboard
- **Estadísticas**: Ver resumen de productos, descuentos y ventas
- **Métricas**: Productos totales, destacados, valor del inventario

#### Gestión de Productos
1. **Crear Producto**:
   - Haz clic en "Nuevo Producto"
   - Completa todos los campos requeridos
   - Sube una imagen arrastrándola o haciendo clic
   - Marca como "destacado" si deseas

2. **Editar Producto**:
   - Haz clic en el icono de editar (lápiz)
   - Modifica los campos necesarios
   - Guarda los cambios

3. **Eliminar Producto**:
   - Haz clic en el icono de eliminar (basura)
   - Confirma la eliminación

#### Sistema de Descuentos
1. **Crear Descuento**:
   - Haz clic en "Nuevo Descuento"
   - Elige entre porcentaje o monto fijo
   - Configura fechas de validez
   - Establece compra mínima (opcional)

2. **Gestionar Cupones**:
   - Activar/desactivar descuentos
   - Editar condiciones
   - Ver estadísticas de uso

### Tienda Online

#### Catálogo de Productos (`/productos`)
- **Filtros**: Por categoría, precio, disponibilidad
- **Búsqueda**: Por nombre, descripción o etiquetas
- **Ordenamiento**: Por nombre, precio, fecha, destacados
- **Vistas**: Grid o lista

#### Detalle de Producto (`/producto/:id`)
- **Galería**: Visualización de imágenes
- **Personalización**: Formulario para solicitar modificaciones
- **WhatsApp**: Contacto directo para consultas
- **Productos relacionados**: Sugerencias automáticas

## 🎨 Personalización

### Colores y Diseño
Los colores se pueden modificar en `src/index.css`:
```css
:root {
  --primary-rose: #d4a574;
  --dusty-rose: #c9a96e;
  --soft-pink: #f5e6d3;
  /* ... más colores */
}
```

### Categorías de Productos
Modifica las categorías en `src/config/admin.config.js`:
```javascript
categories: [
  'Tazas Personalizadas',
  'Camisetas', 
  'Accesorios',
  // Añade más categorías aquí
]
```

### Configuración de Imágenes
Ajusta límites y calidad en el archivo `.env`:
```bash
# Configuración de imágenes
REACT_APP_MAX_FILE_SIZE_MB=5
REACT_APP_IMAGE_QUALITY=0.8
REACT_APP_MAX_IMAGE_WIDTH=1200
REACT_APP_MAX_IMAGE_HEIGHT=1200
```

### Configuración de la Aplicación
Personaliza el comportamiento en el archivo `.env`:
```bash
# Configuración general
REACT_APP_DEBUG_MODE=false
REACT_APP_ITEMS_PER_PAGE=12
REACT_APP_NOTIFICATION_DURATION=4000
```

## 🛠️ Características Técnicas

### Almacenamiento
- **LocalStorage**: Para datos de productos y configuración (desarrollo)
- **Supabase**: Para almacenamiento de imágenes (producción)
- **Compresión**: Imágenes redimensionadas automáticamente

### Funcionalidades
- ✅ CRUD completo de productos
- ✅ Sistema de descuentos y cupones  
- ✅ Subida de imágenes con drag & drop
- ✅ Validación de archivos
- ✅ Compresión automática de imágenes
- ✅ Responsive design
- ✅ Integración WhatsApp Business
- ✅ Sistema de favoritos
- ✅ Búsqueda y filtros avanzados
- ✅ Dashboard con estadísticas

### Seguridad
- Validación de tipos de archivo
- Límites de tamaño de imagen
- Sanitización de nombres de archivo
- URLs públicas seguras

## 📞 Soporte

### Problemas Comunes

**Error: "TU_SUPABASE_URL"**
- Solución: Copia `.env.example` a `.env` y configura las credenciales

**Imágenes no se suben**
- Verifica que el bucket sea público
- Comprueba las credenciales de Supabase
- Revisa la consola para errores

**WhatsApp no funciona**  
- Verifica el formato del número de teléfono
- Debe incluir código de país sin símbolos

### Estructura de Archivos
```
src/
├── components/
│   ├── ImageUploader.js       # Componente de subida de imágenes
│   └── layout/
├── config/
│   └── admin.config.js        # Configuración principal
├── pages/
│   ├── Admin.js              # Panel de administración
│   ├── Products.js           # Catálogo de productos  
│   └── ProductDetail.js      # Detalle de producto
├── utils/
│   ├── config.js            # Configuración WhatsApp
│   └── supabase.js          # Utilidades Supabase
└── styles/                  # Archivos CSS
```

## 🚀 Configuración Rápida

### Pasos Iniciales:
1. **Copiar configuración**: `cp .env.example .env`
2. **Configurar Supabase**: Completa las credenciales en `.env`
3. **Configurar WhatsApp**: Añade tu número en `.env`
4. **Personalizar tienda**: Completa información en `.env`
5. **Iniciar aplicación**: `npm start`

### Archivo .env completo de ejemplo:
```bash
# Supabase
REACT_APP_SUPABASE_URL=https://tu-proyecto.supabase.co
REACT_APP_SUPABASE_ANON_KEY=tu_clave_anon_aqui
REACT_APP_SUPABASE_BUCKET=product-images

# WhatsApp
REACT_APP_WHATSAPP_NUMBER=5491234567890

# Tienda
REACT_APP_STORE_NAME=Mi Boutique
REACT_APP_STORE_EMAIL=info@miboutique.com
REACT_APP_INSTAGRAM_USER=miboutique
```

## 🎯 Próximos Pasos

1. ✅ **Configurar variables de entorno** en el archivo `.env`
2. ✅ **Configurar Supabase** para almacenamiento en la nube  
3. ✅ **Personalizar información** de tu tienda
4. ✅ **Añadir productos** desde el panel admin
5. ✅ **Configurar WhatsApp Business** para atención al cliente

¡Tu sistema está completamente configurado y listo para gestionar tu boutique online! 🌟