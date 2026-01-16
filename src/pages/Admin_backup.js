import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Settings,
  Save,
  X,
  Image as ImageIcon,
  Wrench,
  Globe
} from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import SupabaseDiagnostic from '../components/SupabaseDiagnostic';
import { ADMIN_CONFIG } from '../config/admin.config';
import './Admin.css';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  // Estado para formulario de productos
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    featured: false,
    tags: ''
  });

  // Cargar datos del localStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem('admin_products');
    const savedMaintenance = localStorage.getItem('maintenance_mode');
    
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts);
      setProducts(parsedProducts);
      // Sincronizar con la clave 'products' para la página principal
      localStorage.setItem('products', JSON.stringify(parsedProducts));
    }
    if (savedMaintenance) {
      setMaintenanceMode(JSON.parse(savedMaintenance));
    }
  }, []);

  // Guardar productos en localStorage
  const saveProducts = (newProducts) => {
    setProducts(newProducts);
    // Guardar en ambas claves para compatibilidad
    localStorage.setItem('admin_products', JSON.stringify(newProducts));
    localStorage.setItem('products', JSON.stringify(newProducts));
  };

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
      image: '',
      featured: false,
      tags: ''
    });
    setShowProductForm(false);
    setEditingProduct(null);
  };

  // Manejar modo mantenimiento
  const toggleMaintenanceMode = () => {
    const newMode = !maintenanceMode;
    setMaintenanceMode(newMode);
    localStorage.setItem('maintenance_mode', JSON.stringify(newMode));
  };

  // Editar producto
  const editProduct = (product) => {
    setProductForm({
      ...product,
      tags: product.tags ? product.tags.join(', ') : ''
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

  // Estadísticas básicas
  const stats = {
    totalProducts: products.length,
    featuredProducts: products.filter(p => p.featured).length
  };

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Panel de Administración</h1>
        <p>Gestiona tu boutique de productos personalizados</p>
      </div>

      <div className="admin-tabs">
        <button 
          className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          <TrendingUp size={20} />
          Dashboard
        </button>
        <button 
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          <Package size={20} />
          Productos
        </button>
        <button 
          className={`tab-button ${activeTab === 'maintenance' ? 'active' : ''}`}
          onClick={() => setActiveTab('maintenance')}
        >
          <Settings size={20} />
          Mantenimiento
        </button>
      </div>

      <div className="admin-content">

        {activeTab === 'products' && (
          <div className="products-section">
            <div className="products-header">
              <h2>Gestión de Productos</h2>
              <div className="header-actions">
                <button 
                  className="btn-secondary"
                  onClick={() => setShowDiagnostic(true)}
                  title="Diagnóstico de Supabase"
                >
                  <Settings size={20} />
                  Diagnóstico
                </button>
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
                    {product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <div className="image-placeholder">
                        <ImageIcon size={40} />
                      </div>
                    )}
                    {product.featured && <span className="featured-badge">Destacado</span>}
                  </div>
                  <div className="product-info">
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
          </div>
        )}

        {activeTab === 'maintenance' && (
          <div className="maintenance-section">
            <div className="section-header">
              <h2>Configuración de Mantenimiento</h2>
              <p>Controla el estado de tu tienda</p>
            </div>

            <div className="maintenance-card">
              <div className="maintenance-status">
                <Wrench size={32} />
                <div>
                  <h3>Modo Mantenimiento</h3>
                  <p>
                    {maintenanceMode 
                      ? "La tienda está en mantenimiento. Los visitantes verán un mensaje de mantenimiento." 
                      : "La tienda está activa y funcionando normalmente."
                    }
                  </p>
                </div>
              </div>
              
              <div className="maintenance-controls">
                <button 
                  className={`btn ${maintenanceMode ? 'btn-danger' : 'btn-warning'}`}
                  onClick={toggleMaintenanceMode}
                >
                  <Globe size={20} />
                  {maintenanceMode ? 'Desactivar Mantenimiento' : 'Activar Mantenimiento'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Mantener el resto del contenido del archivo */}
        {activeTab === 'settings' && (
          <div className="settings-section">
            <h2>Configuración</h2>
            <div className="settings-grid">
              <div className="setting-card">
                <h3>Configuración de Tienda</h3>
                <p>Personaliza la información básica de tu boutique</p> 
                      {discount.type === 'percentage' 
                        ? `${discount.value}%` 
                        : `$${discount.value}`}
                    </div>
                    <div className="detail">
                      <strong>Válido hasta:</strong> {new Date(discount.validUntil).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="discount-actions">
                    <button 
                      className="btn-edit"


        {activeTab === 'settings' && (
          <div className="settings-section">
            <h2>Configuración</h2>
            <div className="settings-grid">
              <div className="setting-card">
                <h3>Configuración de Tienda</h3>
                <p>Personaliza la información básica de tu boutique</p>
                <button className="btn-secondary">Configurar</button>
              </div>
              <div className="setting-card">
                <h3>WhatsApp Business</h3>
                <p>Gestiona la integración con WhatsApp</p>
                <button className="btn-secondary">Configurar</button>
              </div>
              <div className="setting-card">
                <h3>Respaldo de Datos</h3>
                <p>Exporta e importa tu información</p>
                <button className="btn-secondary">Gestionar</button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal para formulario de productos */}
      {showProductForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h2>
              <button 
                className="btn-close"
                onClick={() => {
                  setShowProductForm(false);
                  setEditingProduct(null);
                  setProductForm({
                    name: '', description: '', price: '', 
                    image: '', featured: false, tags: ''
                  });
                }}
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleProductSubmit} className="product-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre del Producto</label>
                  <input
                    type="text"
                    value={productForm.name}
                    onChange={(e) => setProductForm({...productForm, name: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={productForm.description}
                  onChange={(e) => setProductForm({...productForm, description: e.target.value})}
                  rows="3"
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

              <div className="form-group full-width">
                <label>Imagen del Producto</label>
                <ImageUploader
                  currentImageUrl={productForm.image}
                  onImageUploaded={(url, path) => {
                    setProductForm({
                      ...productForm, 
                      image: url,
                      imagePath: path
                    });
                  }}
                  placeholder="Subir imagen del producto"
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

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={productForm.featured}
                    onChange={(e) => setProductForm({...productForm, featured: e.target.checked})}
                  />
                  Producto Destacado
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowProductForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={20} />
                  {editingProduct ? 'Actualizar' : 'Crear'} Producto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal para formulario de descuentos */}
      {showDiscountForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>{editingDiscount ? 'Editar Descuento' : 'Nuevo Descuento'}</h2>
              <button 
                className="btn-close"
                onClick={() => {
                  setShowDiscountForm(false);
                  setEditingDiscount(null);
                  setDiscountForm({
                    name: '', description: '', type: 'percentage', value: '',
                    code: '', validFrom: '', validUntil: '', minPurchase: '', active: true
                  });
                }}
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleDiscountSubmit} className="discount-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Nombre del Descuento</label>
                  <input
                    type="text"
                    value={discountForm.name}
                    onChange={(e) => setDiscountForm({...discountForm, name: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Código</label>
                  <input
                    type="text"
                    value={discountForm.code}
                    onChange={(e) => setDiscountForm({...discountForm, code: e.target.value.toUpperCase()})}
                    placeholder="DESCUENTO10"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Descripción</label>
                <textarea
                  value={discountForm.description}
                  onChange={(e) => setDiscountForm({...discountForm, description: e.target.value})}
                  rows="2"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Tipo de Descuento</label>
                  <select
                    value={discountForm.type}
                    onChange={(e) => setDiscountForm({...discountForm, type: e.target.value})}
                  >
                    <option value="percentage">Porcentaje (%)</option>
                    <option value="fixed">Monto Fijo ($)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Valor</label>
                  <input
                    type="number"
                    step="0.01"
                    value={discountForm.value}
                    onChange={(e) => setDiscountForm({...discountForm, value: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Válido Desde</label>
                  <input
                    type="date"
                    value={discountForm.validFrom}
                    onChange={(e) => setDiscountForm({...discountForm, validFrom: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Válido Hasta</label>
                  <input
                    type="date"
                    value={discountForm.validUntil}
                    onChange={(e) => setDiscountForm({...discountForm, validUntil: e.target.value})}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Compra Mínima ($) - Opcional</label>
                <input
                  type="number"
                  step="0.01"
                  value={discountForm.minPurchase}
                  onChange={(e) => setDiscountForm({...discountForm, minPurchase: e.target.value})}
                  placeholder="0"
                />
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={discountForm.active}
                    onChange={(e) => setDiscountForm({...discountForm, active: e.target.checked})}
                  />
                  Descuento Activo
                </label>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowDiscountForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  <Save size={20} />
                  {editingDiscount ? 'Actualizar' : 'Crear'} Descuento
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Componente de Diagnóstico de Supabase */}
      <SupabaseDiagnostic 
        isOpen={showDiagnostic}
        onClose={() => setShowDiagnostic(false)}
      />
    </div>
  );
};

export default Admin;