import { createClient } from '@supabase/supabase-js'
import { SUPABASE_CONFIG, STORAGE_CONFIG } from '../config/admin.config'

// Crear cliente de Supabase
export const supabase = createClient(SUPABASE_CONFIG.url, SUPABASE_CONFIG.anonKey)

// Configuración del bucket de imágenes
export const IMAGES_BUCKET = SUPABASE_CONFIG.imagesBucket

// Función para subir imagen
export const uploadImage = async (file, fileName, folder = 'products') => {
  try {
    // Verificar configuración de Supabase
    if (SUPABASE_CONFIG.url.includes('TU_SUPABASE_URL') || SUPABASE_CONFIG.anonKey.includes('TU_SUPABASE_ANON_KEY')) {
      throw new Error('Por favor configura las credenciales de Supabase en el archivo .env')
    }

    // Redimensionar imagen si es necesario
    const processedFile = await resizeImage(file)
    
    const fileExt = file.name.split('.').pop()
    const uniqueName = `${fileName}-${Date.now()}.${fileExt}`
    const fullPath = `${folder}/${uniqueName}`
    
    const { data, error } = await supabase.storage
      .from(IMAGES_BUCKET)
      .upload(fullPath, processedFile, {
        cacheControl: '3600',
        upsert: false
      })

    if (error) {
      // Manejar errores específicos de Supabase
      if (error.message.includes('row-level security policy')) {
        throw new Error(`Error de permisos en Supabase. Soluciones:
        
1. Ve a Storage → ${IMAGES_BUCKET} → Policies en tu panel de Supabase
2. Crea una política que permita INSERT públicos
3. O desactiva Row Level Security en el bucket

Detalles del error: ${error.message}`)
      }
      
      if (error.message.includes('Bucket not found')) {
        throw new Error(`El bucket '${IMAGES_BUCKET}' no existe. Créalo en tu panel de Supabase: Storage → Create bucket`)
      }

      throw error
    }

    // Obtener URL pública de la imagen
    const { data: { publicUrl } } = supabase.storage
      .from(IMAGES_BUCKET)
      .getPublicUrl(fullPath)

    return {
      success: true,
      url: publicUrl,
      path: data.path,
      fileName: uniqueName
    }
  } catch (error) {
    console.error('Error uploading image:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

// Función para eliminar imagen
export const deleteImage = async (imagePath) => {
  try {
    const { error } = await supabase.storage
      .from(IMAGES_BUCKET)
      .remove([imagePath])

    if (error) {
      throw error
    }

    return { success: true }
  } catch (error) {
    console.error('Error deleting image:', error)
    return {
      success: false,
      error: error.message
    }
  }
}

// Función para validar archivo de imagen
export const validateImageFile = (file) => {
  if (!STORAGE_CONFIG.allowedImageTypes.includes(file.type)) {
    return {
      valid: false,
      error: 'Tipo de archivo no válido. Solo se permiten imágenes (JPEG, PNG, GIF, WebP)'
    }
  }
  
  if (file.size > STORAGE_CONFIG.maxFileSize) {
    const maxSizeMB = Math.round(STORAGE_CONFIG.maxFileSize / (1024 * 1024))
    return {
      valid: false,
      error: `El archivo es demasiado grande. Máximo ${maxSizeMB}MB permitido`
    }
  }
  
  return { valid: true }
}

// Función para redimensionar imagen si es necesario
export const resizeImage = (file) => {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    const img = new Image()
    
    img.onload = () => {
      const { maxImageWidth, maxImageHeight, imageQuality } = STORAGE_CONFIG
      
      let { width, height } = img
      
      // Calcular nuevas dimensiones manteniendo proporción
      if (width > maxImageWidth || height > maxImageHeight) {
        const ratio = Math.min(maxImageWidth / width, maxImageHeight / height)
        width *= ratio
        height *= ratio
      }
      
      canvas.width = width
      canvas.height = height
      
      ctx.drawImage(img, 0, 0, width, height)
      
      canvas.toBlob(resolve, file.type, imageQuality)
    }
    
    img.src = URL.createObjectURL(file)
  })
}

// Función para verificar la configuración de Supabase
export const verifySupabaseConfig = async () => {
  try {
    // Verificar URL y clave
    if (SUPABASE_CONFIG.url.includes('TU_SUPABASE_URL')) {
      return {
        success: false,
        error: 'URL de Supabase no configurada. Edita el archivo .env'
      }
    }

    if (SUPABASE_CONFIG.anonKey.includes('TU_SUPABASE_ANON_KEY')) {
      return {
        success: false,
        error: 'Clave anon de Supabase no configurada. Edita el archivo .env'
      }
    }

    // Verificar conexión listando buckets
    const { data, error } = await supabase.storage.listBuckets()
    
    if (error) {
      return {
        success: false,
        error: `Error de conexión con Supabase: ${error.message}`
      }
    }

    // Verificar si existe el bucket
    const bucketExists = data.some(bucket => bucket.name === IMAGES_BUCKET)
    
    if (!bucketExists) {
      return {
        success: false,
        error: `El bucket '${IMAGES_BUCKET}' no existe. Créalo en Storage → Create bucket`
      }
    }

    return {
      success: true,
      message: 'Configuración de Supabase correcta'
    }

  } catch (error) {
    return {
      success: false,
      error: `Error verificando Supabase: ${error.message}`
    }
  }
}

// Función para probar subida de archivos (sin RLS)
export const testFileUpload = async () => {
  try {
    // Crear un archivo de prueba pequeño
    const testFile = new Blob(['test'], { type: 'text/plain' })
    const testFileName = `test-${Date.now()}.txt`
    
    const { error } = await supabase.storage
      .from(IMAGES_BUCKET)
      .upload(`test/${testFileName}`, testFile)

    if (error) {
      return {
        success: false,
        error: error.message
      }
    }

    // Eliminar el archivo de prueba
    await supabase.storage
      .from(IMAGES_BUCKET)
      .remove([`test/${testFileName}`])

    return {
      success: true,
      message: 'Permisos de subida configurados correctamente'
    }

  } catch (error) {
    return {
      success: false,
      error: error.message
    }
  }
}

export default supabase