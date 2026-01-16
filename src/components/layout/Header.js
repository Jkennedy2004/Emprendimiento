import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { whatsappConfig } from '../../utils/whatsapp';
import { storeConfig } from '../../utils/config';
import './Header.css';
import { isAdminAuthenticated } from '../../utils/auth';

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const openWhatsApp = () => {
    const message = whatsappConfig.messages.generalInquiry();
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="header-logo">
            <Link to="/" className="logo-link">
              <span className="logo-text">{storeConfig.name}</span>
            </Link>
          </div>

          {/* Navegación horizontal */}
          <nav className="header-nav">
            <ul className="nav-list">
              <li>
                <Link 
                  to="/" 
                  className={`nav-link ${isActive('/') ? 'active' : ''}`}
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link 
                  to="/productos" 
                  className={`nav-link ${isActive('/productos') ? 'active' : ''}`}
                >
                  Productos
                </Link>
              </li>
              <li>
                <Link 
                  to="/sobre-nosotros" 
                  className={`nav-link ${isActive('/sobre-nosotros') ? 'active' : ''}`}
                >
                  Sobre Nosotros
                </Link>
              </li>
              {isAdminAuthenticated() && (
                <li>
                  <Link 
                    to="/admin" 
                    className={`nav-link ${isActive('/admin') ? 'active' : ''}`}
                  >
                    Admin
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          {/* Botón de WhatsApp */}
          <div className="header-actions">
            <button 
              onClick={openWhatsApp}
              className="btn btn-whatsapp"
            >
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;