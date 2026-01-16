import React, { useState, useEffect } from 'react';
import { Heart, Award, Leaf, Brush, Sparkles, ThumbsUp, Truck, MessageCircle } from 'lucide-react';
import { whatsappConfig } from '../utils/whatsapp';
import { storeConfig } from '../utils/config';
import './About.css';

const About = () => {
  const [currentImage, setCurrentImage] = useState(0);
  
  // Array de imágenes para el carrusel
  const images = [
    '/gallery1.jpg',
    '/gallery2.jpg',
    '/gallery3.jpg',
    '/gallery4.jpg'
  ];

  // Cambiar imagen automáticamente cada 3 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const openWhatsApp = (message) => {
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  return (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <p className="subtitle">CONÓCENOS</p>
          <h1 className="title">Nuestro pequeño gran <span className="text-elegant">emprendimiento</span></h1>
          <div className="about-intro">
            <div className="about-card">
              <p>
                En {storeConfig.name} creamos llaveros, cuadros, ramos y detalles personalizados con cariño. 
                Creemos que cada pieza debe contar una historia y por eso cuidamos cada paso: desde la idea 
                hasta el empaque final.
              </p>
              <p className="mt-4">
                Amamos los materiales bonitos, los acabados delicados y las combinaciones de colores que hacen 
                sonreír. Si tienes una idea, la hacemos realidad juntos.
              </p>
            </div>
            <div className="about-image">
              <div className="image-carousel">
                <img src={images[currentImage]} alt="Taller y productos personalizados" />
                <div className="carousel-indicators">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      className={`indicator ${index === currentImage ? 'active' : ''}`}
                      onClick={() => setCurrentImage(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="values-section">
        <div className="container">
          <h2>Nuestros valores</h2>
          <div className="values-grid mt-4">
            <div className="value-card">
              <div className="value-icon"><Heart size={22} /></div>
              <h3>Hecho con cariño</h3>
              <p>Cada detalle importa. Ponemos corazón en cada pieza para que sea única para ti.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><Award size={22} /></div>
              <h3>Calidad y detalle</h3>
              <p>Usamos materiales de calidad y acabados prolijos para que duren y se vean hermosos.</p>
            </div>
            <div className="value-card">
              <div className="value-icon"><Leaf size={22} /></div>
              <h3>Elecciones conscientes</h3>
              <p>Buscamos insumos responsables y empaques lindos, cuidando el planeta cuando es posible.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="process-section">
        <div className="container">
          <h2>Así trabajamos</h2>
          <div className="process-steps mt-4">
            <div className="step">
              <div className="step-number">1</div>
              <h3><MessageCircle size={18} />&nbsp;Hablamos tu idea</h3>
              <p>Nos cuentas colores, nombres, fechas y referencias. ¡Nos encanta soñar contigo!</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3><Brush size={18} />&nbsp;Diseñamos tu pieza</h3>
              <p>Elegimos materiales, combinaciones y preparamos un diseño pensado para ti.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3><Sparkles size={18} />&nbsp;Manos a la obra</h3>
              <p>Producimos con cuidado y atención al detalle. Si hace falta, te enviamos avances.</p>
            </div>
            <div className="step">
              <div className="step-number">4</div>
              <h3><Truck size={18} />&nbsp;Entrega bonita</h3>
              <p>Empaque lindo y seguro, listo para regalar o disfrutar. ¡Listo para sorprender!</p>
            </div>
          </div>
        </div>
      </div>

      <div className="materials-section">
        <div className="container">
          <h2>Materiales que amamos</h2>
          <div className="materials-grid mt-4">
            <div className="material-card">
              <h3>Acrílicos</h3>
              <p>Diseños únicos y variados, colores vibrantes y acabados profesionales listos para personalizar.</p>
            </div>
            <div className="material-card">
              <h3>Cajas y empaques personalizados</h3>
              <p>Detalles hechos a mano con dedicación, perfectos para presentar tus regalos de manera especial.</p>
            </div>
            <div className="material-card">
              <h3>Flores eternas de listón</h3>
              <p>Ramos delicados hechos a mano que duran para siempre, perfectos para regalar momentos especiales.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="cta-section container">
        <div>
          <h3 className="cta-title">¿Te gustaría crear algo especial con nosotros?</h3>
          <p>Escríbenos por WhatsApp y armamos tu idea paso a paso.</p>
        </div>
        <button 
          className="btn btn-whatsapp"
          onClick={() => openWhatsApp(whatsappConfig.messages.customOrder())}
        >
          <MessageCircle size={18} /> Hablar por WhatsApp
        </button>
      </div>

      <div className="container" style={{ marginTop: '2rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <ThumbsUp size={18} />
          <span>Productos únicos hechos con amor y dedicación para cada cliente especial ✨</span>
        </div>
      </div>
    </div>
  );
};

export default About;
