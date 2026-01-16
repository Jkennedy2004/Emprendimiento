import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Phone, Heart, Video } from 'lucide-react';
import { whatsappConfig } from '../../utils/whatsapp';
import { storeConfig } from '../../utils/config';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const openWhatsApp = () => {
    const message = whatsappConfig.messages.generalInquiry();
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  return (
    <footer className="footer">
      {/* Sección de ayuda eliminada por solicitud */}

      {/* Main Footer */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <div className="footer-column">
              <div className="footer-logo">
                <span className="logo-text">{storeConfig.name}</span>
              </div>
              <p className="footer-description">
                {storeConfig.tagline}. Emprendimiento dedicado a llaveros, cuadros, ramos y más, 
                personalizados a tu gusto. Trabajamos con materiales de calidad y 
                cuidamos cada detalle para que tus ideas se vuelvan realidad.
              </p>
              <div className="social-links">
                <a 
                  href={`https://www.instagram.com/${storeConfig.social.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link" 
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a 
                  href={`https://www.tiktok.com/@${storeConfig.social.tiktok.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link" 
                  aria-label="TikTok"
                >
                  <Video size={20} />
                </a>
              </div>
            </div>

            {/* Se elimina Enlaces Rápidos y Categorías */}

            {/* WhatsApp */}
            <div className="footer-column">
              <h4 className="footer-title">¡Hablemos!</h4>
              <p className="footer-description">
                ¿Tienes alguna pregunta o quieres hacer un pedido personalizado? 
                Contáctanos directamente por WhatsApp.
              </p>
              
              <div className="whatsapp-cta">
                <button 
                  onClick={openWhatsApp}
                  className="btn btn-whatsapp"
                >
                  <Phone size={18} />
                  Escribir por WhatsApp
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="footer-bottom-left">
              <p>&copy; {currentYear} {storeConfig.name}. Todos los derechos reservados.</p>
            </div>
            <div className="footer-bottom-center">
              <p>
                Hecho con <Heart size={14} className="heart-icon" /> para crear momentos únicos
              </p>
            </div>
            <div className="footer-bottom-right">
              <div className="footer-legal">
                <Link to="/privacidad" className="legal-link">Privacidad</Link>
                <span className="separator">•</span>
                <Link to="/terminos" className="legal-link">Términos</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;