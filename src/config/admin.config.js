// ===================================
// CONFIGURACIÓN DE SUPABASE
// ===================================
// 
// Las credenciales se configuran en el archivo .env
// Copia .env.example a .env y completa los valores

export const SUPABASE_CONFIG = {
  url: process.env.REACT_APP_SUPABASE_URL || 'TU_SUPABASE_URL',
  anonKey: process.env.REACT_APP_SUPABASE_ANON_KEY || 'TU_SUPABASE_ANON_KEY',
  imagesBucket: process.env.REACT_APP_SUPABASE_BUCKET || 'product-images'
}

// ===================================
// CONFIGURACIÓN DE ALMACENAMIENTO
// ===================================

export const STORAGE_CONFIG = {
  // Tipos de archivo permitidos
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
  
  // Tamaño máximo de archivo (en bytes) - configurado desde .env
  maxFileSize: (parseInt(process.env.REACT_APP_MAX_FILE_SIZE_MB) || 5) * 1024 * 1024,
  
  // Carpetas de organización
  folders: {
    products: 'products',
    discounts: 'discounts',
    general: 'general'
  },
  
  // Calidad de compresión (0.1 a 1.0) - configurado desde .env
  imageQuality: parseFloat(process.env.REACT_APP_IMAGE_QUALITY) || 0.8,
  
  // Dimensiones máximas para redimensionar - configurado desde .env
  maxImageWidth: parseInt(process.env.REACT_APP_MAX_IMAGE_WIDTH) || 1200,
  maxImageHeight: parseInt(process.env.REACT_APP_MAX_IMAGE_HEIGHT) || 1200
}

// ===================================
// CONFIGURACIÓN DEL ADMIN
// ===================================

export const ADMIN_CONFIG = {
  // Configuración de productos
  product: {
    categories: [
      // Categorías limitadas por solicitud
      'Llaveros',
      'Cuadros',
      'Ramos',
      'Otros'
    ],
    
    // Campos requeridos
    requiredFields: ['name', 'description', 'price', 'category', 'stock'],
    
    // Valores por defecto
    defaults: {
      stock: 1,
      featured: false,
      active: true
    }
  },
  
  // Configuración de descuentos
  discount: {
    types: [
      { value: 'percentage', label: 'Porcentaje (%)' },
      { value: 'fixed', label: 'Monto Fijo ($)' }
    ],
    
    // Valores por defecto
    defaults: {
      type: 'percentage',
      active: true,
      minPurchase: 0
    }
  },
  
  // Configuración de la interfaz - configurado desde .env
  ui: {
    itemsPerPage: parseInt(process.env.REACT_APP_ITEMS_PER_PAGE) || 12,
    showThumbnails: true,
    autoSave: true,
    confirmDelete: true,
    debugMode: process.env.REACT_APP_DEBUG_MODE === 'true',
    notificationDuration: parseInt(process.env.REACT_APP_NOTIFICATION_DURATION) || 4000
  }
}

const ADMIN_EXPORTS = {
  SUPABASE_CONFIG,
  STORAGE_CONFIG,
  ADMIN_CONFIG
}

export default ADMIN_EXPORTS