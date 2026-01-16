// Configuración de WhatsApp Business y otros ajustes
export const whatsappConfig = {
  // Número de WhatsApp Business - configurado desde .env
  phoneNumber: process.env.REACT_APP_WHATSAPP_NUMBER || "1234567890",
  
  // Mensajes predefinidos
  messages: {
    productInquiry: (productName, productPrice) => 
      `¡Hola! 👋 Me interesa el producto *${productName}* (${productPrice}). ¿Podrías darme más información? 💕`,
    
    customOrder: () => 
      `¡Hola! 🎨 Me gustaría solicitar un producto personalizado. ¿Podrían ayudarme con el diseño y cotización? ✨`,
    
    generalInquiry: () => 
      `¡Hola! 👋 Me gustaría conocer más sobre sus productos personalizados. ¿Podrían ayudarme? 💕`,
    
    bulkOrder: () => 
      `¡Hola! 📦 Estoy interesado/a en realizar un pedido al por mayor. ¿Tienen descuentos especiales? 💼`,
    
    giftInquiry: () => 
      `¡Hola! 🎁 Busco un regalo especial y personalizado. ¿Qué opciones tienen disponibles? ✨`
  }
};

// Configuración de la tienda - configurado desde .env
export const storeConfig = {
  name: process.env.REACT_APP_STORE_NAME || "OM Creaciones",
  tagline: process.env.REACT_APP_STORE_TAGLINE || "Productos únicos y personalizados",
  
  // Información de contacto
  contact: {
    email: process.env.REACT_APP_STORE_EMAIL || "info@omcreaciones.com",
    address: process.env.REACT_APP_STORE_ADDRESS || "Tu dirección aquí",
    city: process.env.REACT_APP_STORE_CITY || "Tu ciudad",
    hours: process.env.REACT_APP_STORE_HOURS || "Lunes a Viernes: 9:00 AM - 6:00 PM"
  },
  
  // Redes sociales
  social: {
    instagram: `@${process.env.REACT_APP_INSTAGRAM_USER || "omcreaciones"}`,
    facebook: process.env.REACT_APP_FACEBOOK_USER || "OMCreaciones",
    tiktok: `@${process.env.REACT_APP_TIKTOK_USER || "omcreaciones"}`
  },
  
  // Políticas
  policies: {
    shipping: "Coordinamos el envío según tu ubicación",
    returns: "30 días para devoluciones",
    customization: "Productos personalizados listos en 5-7 días hábiles"
  }
};

// Función utilitaria para abrir WhatsApp
export const openWhatsApp = (message, phoneNumber = whatsappConfig.phoneNumber) => {
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
};

// Función para formatear precios
export const formatPrice = (price) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(price);
};

// Función para formatear fechas
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const CONFIG_EXPORTS = {
  whatsappConfig,
  storeConfig,
  openWhatsApp,
  formatPrice,
  formatDate
};

export default CONFIG_EXPORTS;