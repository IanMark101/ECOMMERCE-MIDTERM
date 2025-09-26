import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onProductClick, soldCounts, addToCart }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.length === 0 ? (
        <div className="col-span-full text-center text-neutral-500 text-lg">
          No products match your criteria.
        </div>
      ) : (
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={onProductClick}
            soldCount={soldCounts[product.id]}
            addToCart={addToCart}
          />
        ))
      )}
    </div>
  );
};

export default ProductList;
