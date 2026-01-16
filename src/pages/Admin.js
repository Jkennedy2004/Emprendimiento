import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Save,
  X,
  Image as ImageIcon,
  Package
} from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import { ADMIN_CONFIG } from '../config/admin.config';
import './Admin.css';
import { logoutAdmin } from '../utils/auth';

const Admin = () => {
  const [activeTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  

  // Estado para formulario de productos
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    images: [],
    category: ADMIN_CONFIG.product.categories[0] || 'Llaveros',
    featured: false,
    tags: ''
  });

  // Cargar datos del localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem('admin_products');
    
    
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts);
      setProducts(parsedProducts);
      // Sincronizar con la clave 'products' para la página principal
      localStorage.setItem('products', JSON.stringify(parsedProducts));
    }
  }, []);

  // Guardar productos en localStorage
  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    // Guardar en ambas claves para compatibilidad
    localStorage.setItem('admin_products', JSON.stringify(newProducts));
    localStorage.setItem('products', JSON.stringify(newProducts));
  };

  // Funciones relacionadas a mantenimiento eliminadas

  // Manejar envío del formulario de productos
  const handleProductSubmit = (e) => {
    e.preventDefault();
    
    const newProduct = {
      id: editingProduct ? editingProduct.id : Date.now(),
      ...productForm,
      price: parseFloat(productForm.price),
      tags: productForm.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
      createdAt: editingProduct ? editingProduct.createdAt : new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (editingProduct) {
      const updatedProducts = products.map(product => 
        product.id === editingProduct.id ? newProduct : product
      );
      saveProducts(updatedProducts);
    } else {
      saveProducts([...products, newProduct]);
    }

    // Reset form
    setProductForm({
      name: '',
      description: '',
      price: '',
      images: [],
      featured: false,
      tags: ''
    });
    setShowProductForm(false);
    setEditingProduct(null);
  };

  // Editar producto
  const editProduct = (product) => {
    setProductForm({
      ...product,
      category: product.category || (ADMIN_CONFIG.product.categories[0] || 'Llaveros'),
      tags: product.tags ? product.tags.join(', ') : '',
      images: product.images || (product.image ? [product.image] : [])
    });
    setEditingProduct(product);
    setShowProductForm(true);
  };

  // Eliminar producto
  const deleteProduct = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
      const updatedProducts = products.filter(product => product.id !== id);
      saveProducts(updatedProducts);
    }
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Panel de Administración</h1>
        <p>Administra tu emprendimiento de productos personalizados</p>
        <div style={{ marginTop: '0.5rem' }}>
          <button
            className="btn-secondary"
            onClick={() => {
              logoutAdmin();
              window.location.href = '/login';
            }}
          >
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="admin-tabs" aria-hidden={true}>
        <button className={`tab-button active`}>
          <Package size={20} />
          Productos
        </button>
      </div>

      <div className="admin-content">
        {activeTab === 'products' && (
          <div className="products-section">
            <div className="section-header">
              <h2>Gestión de Productos</h2>
              <div className="header-actions">
                <button 
                  className="btn-primary"
                  onClick={() => setShowProductForm(true)}
                >
                  <Plus size={20} />
                  Nuevo Producto
                </button>
              </div>
            </div>

            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    {(product.images && product.images.length > 0) ? (
                      <img src={product.images[0]} alt={product.name} />
                    ) : product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <div className="image-placeholder">
                        <ImageIcon size={40} />
                      </div>
                    )}
                    {product.featured && (
                      <span className="featured-badge">⭐ Destacado</span>
                    )}
                  </div>
                  <div className="product-content">
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="product-meta">
                      <span className="price">${product.price}</span>
                    </div>
                    <div className="product-actions">
                      <button 
                        className="btn-edit"
                        onClick={() => editProduct(product)}
                      >
                        <Edit3 size={16} />
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => deleteProduct(product.id)}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {products.length === 0 && (
              <div className="empty-state">
                <Package size={64} />
                <h3>No hay productos</h3>
                <p>Agrega tu primer producto para comenzar</p>
              </div>
            )}
          </div>
        )}

        {/* Sección de mantenimiento eliminada por solicitud */}
      </div>

      {/* Formulario de productos */}
      {showProductForm && (
        <div className="modal-overlay">
          <div className="modal-content product-modal">
            <div className="modal-header">
              <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>
              <button 
                className="modal-close"
                onClick={() => {
                  setShowProductForm(false);
                  setEditingProduct(null);
                  setProductForm({
                    name: '', description: '', price: '', 
                    images: [], featured: false, tags: ''
                  });
                }}
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleProductSubmit} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre del producto</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Categoría</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    required
                  >
                    {ADMIN_CONFIG.product.categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Precio ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={productForm.price}
                    onChange={(e) => setProductForm({...productForm, price: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Imágenes del producto</label>
                <div className="images-grid">
                  {productForm.images.map((img, index) => (
                    <div key={index} className="image-preview-item">
                      <img src={img} alt={`Producto ${index + 1}`} />
                      <button
                        type="button"
                        className="remove-img-btn"
                        onClick={() => {
                          const newImages = productForm.images.filter((_, i) => i !== index);
                          setProductForm({...productForm, images: newImages});
                        }}
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                <ImageUploader
                  onImageUploaded={(imageUrl) => setProductForm({...productForm, images: [...productForm.images, imageUrl]})}
                  currentImageUrl=""
                  placeholder="Agregar imagen"
                />
              </div>

              <div className="form-group">
                <label>Etiquetas (separadas por comas)</label>
                <input
                  type="text"
                  value={productForm.tags}
                  onChange={(e) => setProductForm({...productForm, tags: e.target.value})}
                  placeholder="personalizado, regalo, único"
                />
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm({...productForm, featured: e.target.checked})}
                  />
                  <span>Producto destacado</span>
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowProductForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={20} />
                  {editingProduct ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Diagnóstico de Supabase retirado por solicitud */}
    </div>
  );
};

export default Admin;