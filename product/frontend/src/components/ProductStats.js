import React from 'react';

function ProductStats({ products }) {
  const totalProducts = products.length;
  const inStockProducts = products.filter(p => p.status === 'in-stock').length;
  const outOfStockProducts = products.filter(p => p.status === 'out-of-stock').length;
  const totalValue = products.reduce((sum, product) => sum + (product.price * product.stock), 0);

  return (
    <div className="stats">
      <div className="stat-item">
        <div className="stat-icon">
          <i className="fas fa-boxes"></i>
        </div>
        <span className="stat-value">{totalProducts}</span>
        <span className="stat-label">Total Products</span>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <i className="fas fa-check-circle"></i>
        </div>
        <span className="stat-value">{inStockProducts}</span>
        <span className="stat-label">In Stock</span>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <i className="fas fa-times-circle"></i>
        </div>
        <span className="stat-value">{outOfStockProducts}</span>
        <span className="stat-label">Out of Stock</span>
      </div>
      <div className="stat-item">
        <div className="stat-icon">
          <i className="fas fa-dollar-sign"></i>
        </div>
        <span className="stat-value">${totalValue.toFixed(2)}</span>
        <span className="stat-label">Total Value</span>
      </div>
    </div>
  );
}

export default ProductStats;