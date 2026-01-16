import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  Star, 
  Package, 
  Truck, 
  ShieldCheck, 
  MessageCircle,
  ArrowRight,
  Plus,
  Minus,
  ShoppingBag
} from 'lucide-react';
import { whatsappConfig } from '../utils/whatsapp';
import { formatPrice } from '../utils/config';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [customizationRequest, setCustomizationRequest] = useState('');
  const [showCustomizationForm, setShowCustomizationForm] = useState(false);

  // Cargar producto
  useEffect(() => {
    const savedProducts = localStorage.getItem('admin_products');
    if (savedProducts) {
      const products = JSON.parse(savedProducts);
      const foundProduct = products.find(p => p.id === parseInt(id));
      
      if (foundProduct) {
        setProduct(foundProduct);
        
        // Encontrar productos relacionados (misma categoría)
        const related = products
          .filter(p => p.id !== foundProduct.id && p.category === foundProduct.category)
          .slice(0, 4);
        setRelatedProducts(related);
      } else {
        // Producto no encontrado, redirigir
        navigate('/productos');
      }
    }
  }, [id, navigate]);

  // Verificar si es favorito
  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('user_favorites') || '[]');
    setIsFavorite(favorites.includes(parseInt(id)));
  }, [id]);

  // Manejar favoritos
  const toggleFavorite = () => {
    const favorites = JSON.parse(localStorage.getItem('user_favorites') || '[]');
    const productId = parseInt(id);
    
    const newFavorites = isFavorite
      ? favorites.filter(fId => fId !== productId)
      : [...favorites, productId];
    
    setIsFavorite(!isFavorite);
    localStorage.setItem('user_favorites', JSON.stringify(newFavorites));
  };

  // Manejar cantidad
  const updateQuantity = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 0)) {
      setQuantity(newQuantity);
    }
  };

  // Contactar por WhatsApp
  const contactForProduct = () => {
    if (!product) return;
    
    let message = whatsappConfig.messages.productInquiry(
      product.name, 
      formatPrice(product.price)
    );
    
    if (quantity > 1) {
      message += `\n\nCantidad deseada: ${quantity} unidades`;
    }
    
    if (customizationRequest.trim()) {
      message += `\n\nPersonalización solicitada: ${customizationRequest}`;
    }
    
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  // Nota: abierto Whatsapp se maneja por contactForProduct; función auxiliar eliminada

  // Compartir producto
  const shareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    } else {
      // Fallback - copiar URL
      navigator.clipboard.writeText(window.location.href);
      alert('¡Enlace copiado al portapapeles!');
    }
  };

  if (!product) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <ShoppingBag size={48} />
          <p>Cargando producto...</p>
        </div>
      </div>
    );
  }

  // Simular múltiples imágenes (normalmente vendrían del backend)
  const productImages = product.image ? [product.image] : [];

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/productos" className="breadcrumb-link">
            <ArrowLeft size={16} />
            Volver a productos
          </Link>
          <span className="breadcrumb-separator">/</span>
          <span className="breadcrumb-current">{product.name}</span>
        </div>

        {/* Contenido principal */}
        <div className="product-detail-content">
          {/* Galería de imágenes */}
          <div className="product-gallery">
            <div className="main-image">
              {productImages.length > 0 ? (
                <img 
                  src={productImages[selectedImage] || productImages[0]} 
                  alt={product.name} 
                />
              ) : (
                <div className="image-placeholder">
                  <ShoppingBag size={80} />
                  <p>Imagen no disponible</p>
                </div>
              )}
              
              {product.featured && (
                <div className="featured-badge">
                  <Star size={16} />
                  Destacado
                </div>
              )}
            </div>
            
            {productImages.length > 1 && (
              <div className="image-thumbnails">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${index === selectedImage ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img src={img} alt={`${product.name} ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Información del producto */}
          <div className="product-info">
            <div className="product-header">
              <div className="product-category">
                <span>{product.category}</span>
              </div>
              
              <div className="product-actions-top">
                <button 
                  className={`btn-favorite ${isFavorite ? 'active' : ''}`}
                  onClick={toggleFavorite}
                >
                  <Heart size={20} />
                </button>
                <button className="btn-share" onClick={shareProduct}>
                  <Share2 size={20} />
                </button>
              </div>
            </div>

            <h1 className="product-title">{product.name}</h1>
            
            <div className="product-price-section">
              <span className="current-price">{formatPrice(product.price)}</span>
            </div>

            <div className="product-description">
              <p>{product.description}</p>
            </div>

            {/* Tags */}
            {product.tags && product.tags.length > 0 && (
              <div className="product-tags">
                <h3>Características:</h3>
                <div className="tags-list">
                  {product.tags.map((tag, index) => (
                    <span key={index} className="tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Stock y cantidad */}
            <div className="stock-section">
              <div className="stock-info">
                {product.stock > 0 ? (
                  <>
                    <Package size={16} />
                    <span className="in-stock">{product.stock} disponibles</span>
                  </>
                ) : (
                  <>
                    <Package size={16} />
                    <span className="out-of-stock">Agotado</span>
                  </>
                )}
              </div>

              {product.stock > 0 && (
                <div className="quantity-selector">
                  <span>Cantidad:</span>
                  <div className="quantity-controls">
                    <button 
                      onClick={() => updateQuantity(-1)}
                      disabled={quantity <= 1}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="quantity-value">{quantity}</span>
                    <button 
                      onClick={() => updateQuantity(1)}
                      disabled={quantity >= product.stock}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Formulario de personalización */}
            <div className="customization-section">
              <button 
                className="customization-toggle"
                onClick={() => setShowCustomizationForm(!showCustomizationForm)}
              >
                ¿Quieres personalizar este producto?
                <ArrowRight 
                  size={16} 
                  className={showCustomizationForm ? 'rotated' : ''} 
                />
              </button>
              
              {showCustomizationForm && (
                <div className="customization-form">
                  <textarea
                    placeholder="Describe cómo te gustaría personalizar este producto (colores, texto, diseño, etc.)"
                    value={customizationRequest}
                    onChange={(e) => setCustomizationRequest(e.target.value)}
                    rows="4"
                  />
                </div>
              )}
            </div>

            {/* Botones de acción */}
            <div className="product-actions">
              <button 
                className="btn-primary btn-contact"
                onClick={contactForProduct}
                disabled={product.stock === 0}
              >
                <MessageCircle size={20} />
                {product.stock > 0 ? 'Consultar por WhatsApp' : 'Consultar Disponibilidad'}
              </button>
            </div>

            {/* Información adicional */}
            <div className="product-features">
              <div className="feature">
                <Truck size={20} />
                <div>
                  <strong>Envío gratis</strong>
                  <p>En pedidos mayores a $50</p>
                </div>
              </div>
              
              <div className="feature">
                <ShieldCheck size={20} />
                <div>
                  <strong>Garantía de calidad</strong>
                  <p>30 días de garantía</p>
                </div>
              </div>
              
              <div className="feature">
                <Package size={20} />
                <div>
                  <strong>Personalización</strong>
                  <p>Productos únicos para ti</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Productos relacionados */}
        {relatedProducts.length > 0 && (
          <div className="related-products">
            <h2>Productos similares</h2>
            <div className="related-grid">
              {relatedProducts.map(relatedProduct => (
                <Link 
                  key={relatedProduct.id} 
                  to={`/producto/${relatedProduct.id}`}
                  className="related-item"
                >
                  <div className="related-image">
                    {relatedProduct.image ? (
                      <img src={relatedProduct.image} alt={relatedProduct.name} />
                    ) : (
                      <div className="image-placeholder">
                        <ShoppingBag size={30} />
                      </div>
                    )}
                  </div>
                  <div className="related-info">
                    <h3>{relatedProduct.name}</h3>
                    <p className="related-price">{formatPrice(relatedProduct.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;