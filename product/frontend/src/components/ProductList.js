import React from 'react';
import ProductItem from './ProductItem';

function ProductList({ products, onEdit, onDelete, onViewDetails, onGenerateQR }) {
  if (products.length === 0) {
    return (
      <div className="list-container">
        <div className="list-header">
          <h2>Product List</h2>
          <span className="product-count">{products.length} products</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon">
            <i className="fas fa-clipboard-list"></i>
          </div>
          <p>No products found. Add your first product above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-container">
      <div className="list-header">
        <h2>Product List</h2>
        <span className="product-count">{products.length} products</span>
      </div>
      <ul className="list">
        {products.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
            onViewDetails={onViewDetails}
            onGenerateQR={onGenerateQR}  
          />
        ))}
      </ul>
    </div>
  );
}

export default ProductList;