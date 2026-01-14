import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm';
import ProductFilters from './components/ProductFilters';
import ProductList from './components/ProductList';
import ProductStats from './components/ProductStats';
import Feedback from './components/Feedback';
import ProductModal from './components/ProductModal';
import './App.css';

function App() {
  // State for products
  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: "Premium Laptop", 
      category: "electronics",
      price: 1299.99,
      stock: 15,
      status: "in-stock",
      createdAt: new Date(2023, 10, 15)
    },
    { 
      id: 2, 
      name: "Wireless Headphones", 
      category: "electronics",
      price: 199.99,
      stock: 42,
      status: "in-stock",
      createdAt: new Date(2023, 10, 20)
    },
    { 
      id: 3, 
      name: "Designer T-Shirt", 
      category: "clothing",
      price: 49.99,
      stock: 0,
      status: "out-of-stock",
      createdAt: new Date(2023, 10, 10)
    },
    { 
      id: 4, 
      name: "Garden Tool Set", 
      category: "home",
      price: 89.99,
      stock: 8,
      status: "in-stock",
      createdAt: new Date(2023, 10, 5)
    }
  ]);

  // State for filters
  const [filters, setFilters] = useState({
    search: '',
    category: 'all',
    status: 'all',
    sortBy: 'newest'
  });

  // State for modals and feedback
  const [activeModal, setActiveModal] = useState(null);
  const [modalData, setModalData] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // Add new product
  const handleAddProduct = (newProduct) => {
    const product = {
      id: '_' + Math.random().toString(36).substr(2, 9),
      ...newProduct,
      createdAt: new Date()
    };
    setProducts([product, ...products]);
    showFeedback(`Product "${newProduct.name}" added successfully!`, 'success');
  };

  // Update product
  const handleUpdateProduct = (id, updates) => {
    setProducts(products.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
    setActiveModal(null);
    showFeedback('Product updated successfully!', 'success');
  };

  // Delete product
  const handleDeleteProduct = (id) => {
    const productToDelete = products.find(p => p.id === id);
    setProducts(products.filter(product => product.id !== id));
    showFeedback(`Product "${productToDelete.name}" deleted!`, 'warning');
  };

  // Show modal
  const showModal = (type, data = null) => {
    setActiveModal(type);
    setModalData(data);
  };

  // Show feedback
  const showFeedback = (message, type) => {
    setFeedback({ message, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  // Filter products
  const filteredProducts = products.filter(product => {
    // Search filter
    if (filters.search && !product.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        !product.category.toLowerCase().includes(filters.search.toLowerCase())) {
      return false;
    }
    
    // Category filter
    if (filters.category !== 'all' && product.category !== filters.category) {
      return false;
    }
    
    // Status filter
    if (filters.status !== 'all' && product.status !== filters.status) {
      return false;
    }
    
    return true;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch(filters.sortBy) {
      case 'newest': return b.createdAt - a.createdAt;
      case 'name-asc': return a.name.localeCompare(b.name);
      case 'name-desc': return b.name.localeCompare(a.name);
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      default: return 0;
    }
  });

  return (
    <div className="container">
      <div className="card">
        <div className="header">
          <div className="header-icon">
            <i className="fas fa-boxes"></i>
          </div>
          <h1>Product Management System</h1>
          <p>Advanced product management with categories, pricing, and stock tracking</p>
        </div>

        <ProductForm onAdd={handleAddProduct} />
        
        <ProductFilters 
          filters={filters}
          onFilterChange={setFilters}
          onClearFilters={() => setFilters({
            search: '',
            category: 'all',
            status: 'all',
            sortBy: 'newest'
          })}
          onExport={() => {
            // Export functionality
            const headers = ['ID', 'Name', 'Category', 'Price', 'Stock', 'Status', 'Added Date'];
            const csvData = [
              headers.join(','),
              ...products.map(product => [
                product.id,
                `"${product.name}"`,
                product.category,
                product.price,
                product.stock,
                product.status,
                product.createdAt.toLocaleDateString()
              ].join(','))
            ].join('\n');
            
            const blob = new Blob([csvData], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `products_export_${new Date().toISOString().split('T')[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            window.URL.revokeObjectURL(url);
            
            showFeedback(`Exported ${products.length} products to CSV!`, 'success');
          }}
        />

        <ProductList 
          products={sortedProducts}
          onEdit={(product) => showModal('edit', product)}
          onDelete={handleDeleteProduct}
          onViewDetails={(product) => showModal('details', product)}
        />

        <ProductStats products={products} />

        <div className="footer">
          <p>Product Management System &copy; 2023 | React Edition</p>
        </div>
      </div>

      {/* Modals */}
      {activeModal === 'edit' && modalData && (
        <ProductModal
          type="edit"
          product={modalData}
          onSave={handleUpdateProduct}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'details' && modalData && (
        <ProductModal
          type="details"
          product={modalData}
          onClose={() => setActiveModal(null)}
        />
      )}

      {activeModal === 'delete' && modalData && (
        <ProductModal
          type="delete"
          product={modalData}
          onConfirm={() => {
            handleDeleteProduct(modalData.id);
            setActiveModal(null);
          }}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Feedback Message */}
      {feedback && (
        <Feedback message={feedback.message} type={feedback.type} />
      )}
    </div>
  );
}

export default App;