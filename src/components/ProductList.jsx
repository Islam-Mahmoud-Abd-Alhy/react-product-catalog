import React, { useState } from 'react';
import ProductCard from './ProductCard';
import productsData from '../data/products';

const ProductList = () => {
  const [hideOutOfStock, setHideOutOfStock] = useState(false);

  const displayedProducts = hideOutOfStock 
    ? productsData.filter(p => p.inStock) 
    : productsData;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8 bg-slate-100 p-4 rounded-lg">
        <h2 className="text-lg font-semibold text-slate-700">
          Total Products: <span className="text-blue-600">{displayedProducts.length}</span>
        </h2>
        
        <button 
          onClick={() => setHideOutOfStock(!hideOutOfStock)}
          className="bg-slate-800 text-white px-4 py-2 rounded-md hover:bg-slate-700 transition"
        >
          {hideOutOfStock ? "Show All" : "Hide Out of Stock"}
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayedProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;