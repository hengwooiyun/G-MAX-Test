import React from 'react';

function ProductFilters({ filters, onFilterChange, onClearFilters, onExport }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value });
  };

  return (
    <div className="controls-bar">
      <div className="search-box">
        <i className="fas fa-search search-icon"></i>
        <input
          type="text"
          className="search-input"
          name="search"
          value={filters.search}
          onChange={handleChange}
          placeholder="Search products..."
        />
      </div>
      
      <div className="filter-controls">
        <select
          className="filter-select"
          name="category"
          value={filters.category}
          onChange={handleChange}
        >
          <option value="all">All Categories</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
          <option value="home">Home & Garden</option>
          <option value="other">Other</option>
        </select>
        
        <select
          className="filter-select"
          name="status"
          value={filters.status}
          onChange={handleChange}
        >
          <option value="all">All Status</option>
          <option value="in-stock">In Stock</option>
          <option value="out-of-stock">Out of Stock</option>
        </select>
        
        <select
          className="filter-select"
          name="sortBy"
          value={filters.sortBy}
          onChange={handleChange}
        >
          <option value="newest">Newest First</option>
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="price-low">Price (Low to High)</option>
          <option value="price-high">Price (High to Low)</option>
        </select>
      </div>
      
      <div className="action-buttons">
        <button className="secondary-btn" onClick={onExport} title="Export to CSV">
          <i className="fas fa-file-export"></i> Export
        </button>
        <button className="secondary-btn" onClick={onClearFilters} title="Clear all filters">
          <i className="fas fa-filter"></i> Clear Filters
        </button>
      </div>
    </div>
  );
}

export default ProductFilters;