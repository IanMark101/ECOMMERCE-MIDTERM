import React from 'react';

const ProductCard = ({ product, onProductClick, soldCount, addToCart }) => {
  const stockColor = product.stock < 10 ? 'text-red-500' : 'text-green-500';

  return (
    <div className="bg-white rounded-md border border-neutral-200 shadow-sm flex flex-col transition-all duration-300 hover:shadow-lg">
      <div 
        onClick={() => onProductClick(product)} 
        className="cursor-pointer"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="w-full h-48 object-cover object-center rounded-t-md"
          onError={(e) => { 
            e.target.onerror = null; 
            e.target.src = "https://placehold.co/600x400/e5e5e5/9ca3af?text=Image+Not+Found"; 
          }}
        />
      </div>
      <div className="p-4 flex-grow flex flex-col">
        <h2 
          onClick={() => onProductClick(product)}
          className="text-lg font-semibold text-neutral-900 truncate mb-1 cursor-pointer hover:text-neutral-700 transition-colors duration-200"
        >
          {product.title}
        </h2>
        <p className="text-sm text-neutral-500 mb-2">{product.category}</p>
        <div className="flex items-center justify-between text-base font-bold mb-2">
          <span className="text-neutral-900">
            ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
          </span>
          {product.discountPercentage > 0 && (
            <span className="text-sm text-neutral-400 line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
        <div className="flex justify-between items-center text-sm text-neutral-500">
          <span>{product.rating} ★</span>
          <span className={stockColor}>Stock: {product.stock}</span>
        </div>
        <div className="mt-2 text-sm text-neutral-500">
          Sold: {soldCount}
        </div>

        {/* Updated Button */}
        <button
          onClick={() => addToCart(product)}
          className="mt-auto w-full py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
