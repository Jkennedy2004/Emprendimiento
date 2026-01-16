import React, { useState, useRef } from 'react';
import { Upload, X, AlertCircle, CheckCircle } from 'lucide-react';
import { uploadImage, validateImageFile } from '../utils/supabase';
import './ImageUploader.css';

const ImageUploader = ({ 
  onImageUploaded, 
  currentImageUrl = '', 
  placeholder = 'Subir imagen del producto',
  maxFiles = 1 
}) => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(currentImageUrl);
  const fileInputRef = useRef(null);

  const handleFileSelect = async (file) => {
    setError('');
    setSuccess('');
    
    // Validar archivo
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    // Crear preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target.result);
    };
    reader.readAsDataURL(file);

    // Subir archivo
    setUploading(true);
    setUploadProgress(10);

    try {
      // Simular progreso de subida
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);

      const result = await uploadImage(file, `product-${Date.now()}`);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      if (result.success) {
        setSuccess('¡Imagen subida exitosamente!');
        onImageUploaded(result.url, result.path);
        setTimeout(() => setSuccess(''), 3000);
      } else {
        setError(result.error || 'Error al subir la imagen');
        setPreviewUrl(currentImageUrl);
      }
    } catch (err) {
      setError('Error inesperado al subir la imagen');
      setPreviewUrl(currentImageUrl);
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleFileInputChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const removeImage = () => {
    setPreviewUrl('');
    onImageUploaded('', '');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="image-uploader">
      <div 
        className={`upload-area ${dragOver ? 'drag-over' : ''} ${previewUrl ? 'has-image' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => !uploading && fileInputRef.current?.click()}
      >
        {previewUrl ? (
          <div className="image-preview">
            <img src={previewUrl} alt="Preview" />
            <div className="image-overlay">
              <button
                type="button"
                className="remove-image-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage();
                }}
              >
                <X size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div className="upload-placeholder">
            {uploading ? (
              <div className="upload-progress">
                <div className="progress-circle">
                  <div className="progress-text">{uploadProgress}%</div>
                </div>
                <p>Subiendo imagen...</p>
              </div>
            ) : (
              <>
                <div className="upload-icon">
                  <Upload size={40} />
                </div>
                <h3>{placeholder}</h3>
                <p>Arrastra una imagen aquí o haz clic para seleccionar</p>
                <div className="upload-specs">
                  <span>Formatos: JPEG, PNG, GIF, WebP</span>
                  <span>Tamaño máximo: 5MB</span>
                </div>
              </>
            )}
          </div>
        )}

        {uploading && uploadProgress > 0 && (
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileInputChange}
        style={{ display: 'none' }}
        disabled={uploading}
      />

      {error && (
        <div className="upload-message error">
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {success && (
        <div className="upload-message success">
          <CheckCircle size={16} />
          {success}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;