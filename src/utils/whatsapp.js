// Configuración de WhatsApp Business
import { storeConfig, formatPrice } from './config';

// Configuración de WhatsApp
export const whatsappConfig = {
  // Número de WhatsApp desde variables de entorno
  phoneNumber: process.env.REACT_APP_WHATSAPP_NUMBER || "1234567890",
  
  // Mensajes predefinidos
  messages: {
    // Consulta general
    generalInquiry: () => {
      return [
        `¡Hola ${storeConfig.name}! 👋`,
        `Me gustaría conocer más sobre sus productos personalizados ✨`,
        `¿Podrían ayudarme con información y opciones? 😊`
      ].join('\n');
    },
    
    // Consulta por producto específico
    productInquiry: (productName, productPrice) => {
      return [
        `¡Hola ${storeConfig.name}! 👋`,
        `Me interesa el producto: *${productName}*`,
        productPrice ? `Precio visto: *${productPrice}*` : null,
        '',
        `¿Podrían darme más detalles y disponibilidad? 🙏`
      ].filter(Boolean).join('\n');
    },
    
    // Pedido personalizado
    customOrder: () => {
      return [
        `¡Hola ${storeConfig.name}! 👋`,
        `Quiero hacer un *pedido personalizado* 🎨`,
        `• Idea/temática: ______`,
        `• Colores/estilo: ______`,
        `• Fecha límite (si aplica): ______`,
        '',
        `¿Me indican tiempos, precios y cómo seguimos? 🙌`
      ].join('\n');
    },
    
    // Consulta sobre categoría
    categoryInquiry: (category) => {
      return [
        `¡Hola ${storeConfig.name}! 👋`,
        `Me interesan los *${category}*`,
        `¿Tienen modelos disponibles y precios? 😊`
      ].join('\n');
    },
    
    // Soporte técnico
    support: () => {
      return [
        `Hola ${storeConfig.name} 👋`,
        `Necesito ayuda con mi pedido 🛠️`,
        `• Número/ref (si tienes): ______`,
        `• Detalle del problema: ______`,
        '',
        `¡Gracias por su ayuda! 🙏`
      ].join('\n');
    }
  },
  
  // Generar URL de WhatsApp
  generateWhatsAppURL: (message = '') => {
    const encodedMessage = encodeURIComponent(message);
    const raw = whatsappConfig.phoneNumber || '';
    // Limpiar a solo dígitos
    let clean = String(raw).replace(/[^\d]/g, '');
    // No forzar prefijos: usar tal cual viene del .env (el usuario ya definió su formato)
    if (!clean) clean = '1234567890';
    return `https://wa.me/${clean}?text=${encodedMessage}`;
  },
  
  // Abrir WhatsApp con mensaje
  openWhatsApp: (message = '') => {
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  }
};

// Función de utilidad para abrir WhatsApp directamente
export const openWhatsAppChat = (message = '') => {
  whatsappConfig.openWhatsApp(message);
};

// Función específica para productos
export const contactForProduct = (product) => {
  const prettyPrice = typeof product.price === 'number' ? formatPrice(product.price) : product.price;
  const message = whatsappConfig.messages.productInquiry(product.name, prettyPrice);
  whatsappConfig.openWhatsApp(message);
};

// Función para consulta general
export const contactGeneral = () => {
  const message = whatsappConfig.messages.generalInquiry();
  whatsappConfig.openWhatsApp(message);
};

// Función para pedidos personalizados
export const contactForCustomOrder = () => {
  const message = whatsappConfig.messages.customOrder();
  whatsappConfig.openWhatsApp(message);
};

// Función para soporte
export const contactSupport = () => {
  const message = whatsappConfig.messages.support();
  whatsappConfig.openWhatsApp(message);
};