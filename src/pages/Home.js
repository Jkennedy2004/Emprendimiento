import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Truck, Users, Palette } from 'lucide-react';
import { whatsappConfig } from '../utils/whatsapp';
import { formatPrice } from '../utils/config';
import './Home.css';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);

  const openWhatsApp = (message) => {
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  const contactForProduct = (product) => {
    const message = whatsappConfig.messages.productInquiry(product.name, formatPrice(product.price));
    openWhatsApp(message);
  };

  const contactForCustomOrder = () => {
    const message = whatsappConfig.messages.customOrder();
    openWhatsApp(message);
  };

  // Cargar productos destacados desde localStorage
  useEffect(() => {
    const loadFeaturedProducts = () => {
      try {
        // Cargar productos desde localStorage
        const allProducts = JSON.parse(localStorage.getItem('products') || '[]');
        
        // Filtrar productos que están marcados como destacados
        const featured = allProducts.filter(product => product.featured === true);
        
        setFeaturedProducts(featured);
      } catch (error) {
        console.error('Error cargando productos destacados:', error);
        setFeaturedProducts([]);
      }
    };

    loadFeaturedProducts();
  }, []);

  const features = [
    {
      icon: <Palette />,
      title: "100% Personalizado",
      description: "Cada pieza se diseña contigo: colores, nombres, fechas y más"
    },
    {
      icon: <Award />,
      title: "Calidad Premium",
      description: "Materiales de calidad y acabados cuidados para mayor durabilidad"
    },
    {
      icon: <Truck />,
      title: "Entrega Rápida",
      description: "Te entregamos a tiempo para tus fechas especiales"
    },
    {
      icon: <Users />,
      title: "Atención Personal",
      description: "Hablamos por WhatsApp y te guiamos en la personalización"
    }
  ];

  return (
    <div className="home">
      {/* Hero Section Simple */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <span>PRODUCTOS PERSONALIZADOS</span>
            </div>
            
            <h1 className="hero-title">
              Llaveros y <span className="gradient-text">Cuadros</span><br/>
              Personalizados
            </h1>
            
            <p className="hero-description">
              Emprendimiento dedicado a crear llaveros, cuadros, ramos y más, personalizados a tu gusto. 
              Usamos materiales de calidad y cuidamos cada detalle para que tus ideas tomen forma.
            </p>
            
            <div className="hero-actions">
              <Link to="/productos" className="btn btn-primary hero-btn">
                Explorar Colección
              </Link>
              
              <button 
                onClick={contactForCustomOrder}
                className="btn btn-secondary hero-btn"
              >
                Consulta Personalizada
              </button>
            </div>
          </div>
          
          <div className="hero-image">
            <video 
              autoPlay 
              loop 
              muted 
              playsInline
              className="hero-video"
            >
              <source src="/video.mp4" type="video/mp4" />
              Tu navegador no soporta videos HTML5.
            </video>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">PRODUCTOS DESTACADOS</h2>
              <p className="section-subtitle">
                Nuestras piezas más populares, seleccionadas especialmente para ti.
              </p>
            </div>
            
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img 
                      src={product.image || '/api/placeholder/300/300'} 
                      alt={product.name}
                      onError={(e) => {
                        e.target.src = '/api/placeholder/300/300';
                      }}
                    />
                    <div className="product-overlay">
                      <Link 
                        to={`/producto/${product.id}`} 
                        className="btn btn-primary btn-sm"
                      >
                        Ver Detalles
                      </Link>
                    </div>
                  </div>
                  
                  <div className="product-info">
                    <div className="product-category">{product.category}</div>
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-description">{product.description}</p>
                    
                    <div className="product-price">
                      <span className="current-price">${product.price}</span>
                    </div>
                    
                    <button 
                      onClick={() => contactForProduct(product)}
                      className="btn btn-whatsapp btn-full"
                    >
                      Consultar por WhatsApp
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="section-cta">
              <Link to="/productos" className="btn btn-primary">
                Ver Todos los Productos
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">¿Por qué elegirnos?</h2>
            <p className="section-subtitle">
              Hacemos que cada producto sea una experiencia única
            </p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  {feature.icon}
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section eliminada por solicitud */}
    </div>
  );
};

export default Home;