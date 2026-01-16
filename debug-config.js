// Debug temporal - verificar configuración
import { storeConfig } from './src/utils/config.js';

console.log('🔍 DEBUG - Configuración actual:');
console.log('Store name:', storeConfig.name);
console.log('Store tagline:', storeConfig.tagline);
console.log('Store email:', storeConfig.contact.email);

console.log('🔍 Variables de entorno:');
console.log('REACT_APP_STORE_NAME:', process.env.REACT_APP_STORE_NAME);
console.log('REACT_APP_STORE_TAGLINE:', process.env.REACT_APP_STORE_TAGLINE);
console.log('REACT_APP_STORE_EMAIL:', process.env.REACT_APP_STORE_EMAIL);