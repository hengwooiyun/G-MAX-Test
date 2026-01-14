import React, { useState } from 'react';

function ProductModal({ type, product, onSave, onConfirm, onClose }) {
  const [editData, setEditData] = useState(product ? {
    name: product.name,
    category: product.category,
    price: product.price,
    stock: product.stock,
    status: product.status
  } : null);

  const categoryMap = {
    'electronics': 'Electronics',
    'clothing': 'Clothing',
    'books': 'Books',
    'home': 'Home & Garden',
    'other': 'Other'
  };

  const handleSave = () => {
    onSave(product.id, {
      ...editData,
      price: parseFloat(editData.price) || 0,
      stock: parseInt(editData.stock) || 0
    });
  };

  if (type === 'edit') {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <div className="modal-header">
            <div className="modal-title">
              <i className="fas fa-edit" style={{ color: '#ff9800' }}></i>
              Edit Product
            </div>
            <button className="modal-close" onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <input
            type="text"
            className="form-input"
            value={editData.name}
            onChange={(e) => setEditData({...editData, name: e.target.value})}
            placeholder="Product name..."
            style={{ marginBottom: '20px' }}
          />
          <select
            className="form-select"
            value={editData.category}
            onChange={(e) => setEditData({...editData, category: e.target.value})}
            style={{ marginBottom: '20px' }}
          >
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="home">Home & Garden</option>
            <option value="other">Other</option>
          </select>
          <input
            type="number"
            className="form-input"
            value={editData.price}
            onChange={(e) => setEditData({...editData, price: e.target.value})}
            placeholder="Price"
            step="0.01"
            min="0"
            style={{ marginBottom: '20px' }}
          />
          <input
            type="number"
            className="form-input"
            value={editData.stock}
            onChange={(e) => setEditData({...editData, stock: e.target.value})}
            placeholder="Stock quantity"
            min="0"
            style={{ marginBottom: '20px' }}
          />
          <select
            className="form-select"
            value={editData.status}
            onChange={(e) => setEditData({...editData, status: e.target.value})}
            style={{ marginBottom: '25px' }}
          >
            <option value="in-stock">In Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="secondary-btn" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </button>
            <button className="form-btn" onClick={handleSave} style={{ flex: 1 }}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'details') {
    return (
      <div className="modal-overlay">
        <div className="modal">
          <div className="modal-header">
            <div className="modal-title">
              <i className="fas fa-info-circle" style={{ color: '#0284c7' }}></i>
              Product Details
            </div>
            <button className="modal-close" onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div className="details-content">
            <div className="detail-row">
              <span className="detail-label">Product Name:</span>
              <span className="detail-value">{product.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Category:</span>
              <span className="detail-value">{categoryMap[product.category] || product.category}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Price:</span>
              <span className="detail-value">${product.price ? product.price.toFixed(2) : '0.00'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Stock Quantity:</span>
              <span className="detail-value">{product.stock} units</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status:</span>
              <span className={`status-badge status-${product.status}`} style={{ margin: 0 }}>
                {product.status === 'in-stock' ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Product ID:</span>
              <span className="detail-value">{product.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Added Date:</span>
              <span className="detail-value">{product.createdAt.toLocaleDateString()}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Total Value:</span>
              <span className="detail-value">${(product.price * product.stock).toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'delete') {
    return (
      <div className="modal-overlay delete-modal">
        <div className="modal">
          <div className="modal-header">
            <div className="modal-title">
              <i className="fas fa-exclamation-triangle" style={{ color: '#f44336' }}></i>
              Confirm Delete
            </div>
            <button className="modal-close" onClick={onClose}>
              <i className="fas fa-times"></i>
            </button>
          </div>
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: '64px', color: '#f44336', marginBottom: '20px' }}>
              <i className="fas fa-trash-alt"></i>
            </div>
            <h3 style={{ color: '#2d3748', marginBottom: '15px', fontSize: '20px' }}>Delete Product?</h3>
            <p style={{ color: '#718096', marginBottom: '25px', lineHeight: 1.6 }}>
              Are you sure you want to delete this product?<br />
              This action cannot be undone.
            </p>
            <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '12px', margin: '20px 0' }}>
              <div style={{ fontWeight: 700, color: '#2d3748', fontSize: '18px' }}>
                {product.name}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button className="secondary-btn" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </button>
            <button 
              className="form-btn" 
              onClick={onConfirm}
              style={{ flex: 1, background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)' }}
            >
              <i className="fas fa-trash-alt"></i> Delete
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

export default ProductModal;