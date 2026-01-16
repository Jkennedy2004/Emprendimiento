import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { 
  Filter, 
  Search, 
  Grid, 
  List, 
  Star, 
  Heart, 
  ShoppingBag,
  Tag,
  ArrowRight
} from 'lucide-react';
import { whatsappConfig } from '../utils/whatsapp';
import { formatPrice } from '../utils/config';
import './Products.css';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // grid | list
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const allowedCategories = useMemo(() => ['Llaveros', 'Cuadros', 'Ramos', 'Otros'], []);

  const categories = [
    'Todos',
    'Llaveros',
    'Cuadros',
    'Ramos',
    'Otros'
  ];

  // Cargar productos del localStorage (creados en admin)
  useEffect(() => {
    const savedProducts = localStorage.getItem('admin_products');
    if (savedProducts) {
      let productsData = JSON.parse(savedProducts);

      // Normaliza categorías a la lista permitida; las desconocidas se marcan como 'Otros'
      productsData = productsData.map((p) => {
        const current = (p.category || '').trim();
        const match = allowedCategories.find(c => c.toLowerCase() === current.toLowerCase());
        return { ...p, category: match || 'Otros' };
      });

      setProducts(productsData);
      setFilteredProducts(productsData);
    }
  }, [allowedCategories]);

  // Cargar favoritos del localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('user_favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Filtrar y ordenar productos
  useEffect(() => {
    let filtered = products;

    // Filtro por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.tags && product.tags.some(tag => 
          tag.toLowerCase().includes(searchTerm.toLowerCase())
        ))
      );
    }

    // Filtro por categoría
    if (selectedCategory && selectedCategory !== 'Todos') {
      filtered = filtered.filter(product => 
        product.category === selectedCategory
      );
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'newest':
          return new Date(b.createdAt) - new Date(a.createdAt);
        case 'featured':
          return b.featured - a.featured;
        default:
          return 0;
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, sortBy]);

  // Manejar favoritos
  const toggleFavorite = (productId) => {
    const newFavorites = favorites.includes(productId)
      ? favorites.filter(id => id !== productId)
      : [...favorites, productId];
    
    setFavorites(newFavorites);
    localStorage.setItem('user_favorites', JSON.stringify(newFavorites));
  };

  // Función para contactar por WhatsApp
  const contactWhatsApp = (product) => {
    const message = whatsappConfig.messages.productInquiry(
      product.name, 
      formatPrice(product.price)
    );
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  const openWhatsApp = (message) => {
    const url = whatsappConfig.generateWhatsAppURL(message);
    window.open(url, '_blank');
  };

  return (
    <div className="products-page">
      <div className="products-hero">
        <div className="hero-content">
          <h1>Nuestra Colección</h1>
          <p>Descubre productos únicos y personalizados, creados especialmente para ti</p>
        </div>
      </div>

      <div className="products-container">
        {/* Barra de filtros y búsqueda */}
        <div className="products-header">
          <div className="search-section">
            <div className="search-bar">
              <Search size={20} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter size={20} />
              Filtros
            </button>
          </div>

          <div className="view-controls">
            <div className="sort-select">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Ordenar por nombre</option>
                <option value="price-low">Precio: menor a mayor</option>
                <option value="price-high">Precio: mayor a menor</option>
                <option value="newest">Más recientes</option>
                <option value="featured">Destacados</option>
              </select>
            </div>
            
            <div className="view-mode">
              <button 
                className={viewMode === 'grid' ? 'active' : ''}
                onClick={() => setViewMode('grid')}
              >
                <Grid size={20} />
              </button>
              <button 
                className={viewMode === 'list' ? 'active' : ''}
                onClick={() => setViewMode('list')}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Filtros expandibles */}
        {showFilters && (
          <div className="filters-panel">
            <div className="filter-group">
              <h3>Categorías</h3>
              <div className="category-buttons">
                {categories.map(category => (
                  <button
                    key={category}
                    className={`category-btn ${selectedCategory === category || (category === 'Todos' && !selectedCategory) ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(category === 'Todos' ? '' : category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Contador de productos */}
        <div className="products-count">
          <p>{filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}</p>
        </div>

        {/* Grid/Lista de productos */}
        {filteredProducts.length > 0 ? (
          <div className={`products-${viewMode}`}>
            {filteredProducts.map(product => (
              <div key={product.id} className="product-item">
                <div className="product-image">
                  {product.image ? (
                    <img src={product.image} alt={product.name} />
                  ) : (
                    <div className="image-placeholder">
                      <ShoppingBag size={40} />
                    </div>
                  )}
                  
                  <div className="product-overlay">
                    <button 
                      className={`favorite-btn ${favorites.includes(product.id) ? 'active' : ''}`}
                      onClick={() => toggleFavorite(product.id)}
                    >
                      <Heart size={20} />
                    </button>
                    <button 
                      className="quick-contact-btn"
                      onClick={() => contactWhatsApp(product)}
                    >
                      <ShoppingBag size={20} />
                    </button>
                  </div>

                  {product.featured && (
                    <div className="featured-badge">
                      <Star size={16} />
                      Destacado
                    </div>
                  )}
                </div>

                <div className="product-info">
                  <div className="product-category">
                    <Tag size={14} />
                    {product.category}
                  </div>
                  
                  <h3 className="product-title">
                    <Link to={`/producto/${product.id}`}>
                      {product.name}
                    </Link>
                  </h3>
                  
                  <p className="product-description">
                    {product.description}
                  </p>

                  {product.tags && product.tags.length > 0 && (
                    <div className="product-tags">
                      {product.tags.slice(0, 3).map((tag, index) => (
                        <span key={index} className="tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="product-bottom">
                    <div className="product-price">
                      {formatPrice(product.price)}
                    </div>
                    
                    <div className="product-actions">
                      <button 
                        className="contact-btn"
                        onClick={() => contactWhatsApp(product)}
                      >
                        Consultar
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="product-stock">
                    {product.stock > 0 ? (
                      <span className="in-stock">En stock ({product.stock} disponibles)</span>
                    ) : (
                      <span className="out-of-stock">Agotado</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-products">
            <div className="no-products-content">
              <ShoppingBag size={64} />
              <h2>No se encontraron productos</h2>
              <p>Intenta ajustar los filtros o términos de búsqueda</p>
              <button 
                className="reset-filters-btn"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('');
                  setSortBy('name');
                }}
              >
                Limpiar filtros
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sección de ayuda */}
      <div className="help-section">
        <div className="help-content">
          <h2>¿Necesitas algo personalizado?</h2>
          <p>Creamos productos únicos según tus ideas y especificaciones</p>
          <button 
            className="custom-order-btn"
            onClick={() => openWhatsApp(whatsappConfig.messages.customOrder())}
          >
            Solicitar Personalización
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Products;