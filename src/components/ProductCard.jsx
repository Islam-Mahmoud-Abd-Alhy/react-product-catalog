import React from 'react';

const ProductCard = ({ product }) => {
  const { name, price, description, image, inStock } = product;

  const handleAddToCart = () => {
    alert("Product has been added to your cart successfully! 🛒");
  };

  const handleShowDetails = () => {
    alert(`Product Name: ${name}`);
  };

  return (
    <div className={`rounded-xl shadow-lg overflow-hidden border transition-all hover:scale-105 p-4 ${!inStock ? 'bg-gray-200 opacity-75' : 'bg-white'}`}>
      <img src={image} alt={name} className="w-full h-40 object-cover rounded-md" />
      <div className="mt-4">
        <h3 className="text-xl font-bold text-slate-800">{name}</h3>
        <p className="text-gray-600 text-sm my-2">{description}</p>
        <p className="text-blue-600 font-bold text-lg">${price}</p>

        {!inStock ? (
          <p className="text-red-600 font-semibold mt-2">Out of Stock ❌</p>
        ) : (
          <p className="text-green-600 font-semibold mt-2">In Stock ✅</p>
        )}

        <div className="flex gap-2 mt-4">
          <button 
            onClick={handleAddToCart}
            disabled={!inStock}
            className={`flex-1 py-2 rounded-lg text-white font-medium ${inStock ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}
          >
            Add to Cart
          </button>
          <button 
            onClick={handleShowDetails}
            className="flex-1 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 font-medium"
          >
            Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;