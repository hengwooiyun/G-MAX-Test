import React from 'react';

function ProductItem({ product, onEdit, onDelete, onViewDetails, onGenerateQR }) {
  const categoryMap = {
    'electronics': 'Electronics',
    'clothing': 'Clothing',
    'books': 'Books',
    'home': 'Home & Garden',
    'other': 'Other'
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete "${product.name}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <li className="list-item">
      <div className="product-info">
        <div style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
          <div className="product-name">{product.name}</div>
          <span className={`status-badge status-${product.status}`}>
            {product.status === 'in-stock' ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        <div className="product-details">
          <div className="detail-item">
            <span className="detail-label">Category:</span>
            <span className="category-tag">{categoryMap[product.category] || product.category}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Price:</span>
            <span className="price-tag">${product.price.toFixed(2)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Stock:</span>
            <span>{product.stock} units</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">ID:</span>
            <span>{product.id}</span>
          </div>
        </div>
      </div>
      <div className="actions">
        <button 
          className="action-btn details-btn" 
          onClick={() => onViewDetails(product)}
          title="View Details"
        >
          <i className="fas fa-eye"></i>
        </button>
        <button 
          className="action-btn edit-btn" 
          onClick={() => onEdit(product)}
          title="Edit"
        >
          <i className="fas fa-edit"></i>
        </button>
        {/* NEW: QR Code Button */}
        <button 
          className="action-btn qr-btn"
          onClick={() => onGenerateQR(product)}
          title="Generate QR Code"
        >
          <i className="fas fa-qrcode"></i>
        </button>
        <button 
          className="action-btn delete-btn" 
          onClick={handleDelete}
          title="Delete"
        >
          <i className="fas fa-trash"></i>
        </button>
      </div>
    </li>
  );
}

export default ProductItem;