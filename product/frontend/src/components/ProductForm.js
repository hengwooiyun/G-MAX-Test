import React, { useState } from 'react';

function ProductForm({ onAdd }) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'electronics',
    price: '',
    stock: '1',
    status: 'in-stock'
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;
    
    onAdd({
      ...formData,
      price: parseFloat(formData.price) || 0,
      stock: parseInt(formData.stock) || 0
    });
    
    setFormData({
      name: '',
      category: 'electronics',
      price: '',
      stock: '1',
      status: 'in-stock'
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <form className="advanced-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="productName">
            <i className="fas fa-tag"></i> Product Name *
          </label>
          <input
            type="text"
            className="form-input"
            id="productName"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name..."
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="productCategory">
            <i className="fas fa-folder"></i> Category
          </label>
          <select
            className="form-select"
            id="productCategory"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="home">Home & Garden</option>
            <option value="other">Other</option>
          </select>
        </div>
      </div>
      
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="productPrice">
            <i className="fas fa-dollar-sign"></i> Price (RM)
          </label>
          <input
            type="number"
            className="form-input"
            id="productPrice"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="0.00"
            min="0"
            step="0.01"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="productStock">
            <i className="fas fa-box"></i> Stock Quantity
          </label>
          <input
            type="number"
            className="form-input"
            id="productStock"
            name="stock"
            value={formData.stock}
            onChange={handleChange}
            placeholder="Quantity"
            min="0"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="productStatus">
            <i className="fas fa-check-circle"></i> Status
          </label>
          <select
            className="form-select"
            id="productStatus"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="in-stock">In Stock</option>
            <option value="out-of-stock">Out of Stock</option>
          </select>
        </div>
      </div>
      
      <button type="submit" className="form-btn">
        <i className="fas fa-plus-circle"></i> Add Product
      </button>
    </form>
  );
}

export default ProductForm;