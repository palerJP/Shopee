import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, onProductClick, soldCounts, addToCart }) => {
  if (products.length === 0) {
    return (
      <div className="text-center text-neutral-500 py-20 text-lg">
        No products found.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onClick={onProductClick}
          addToCart={addToCart}
          soldCount={soldCounts[product.id] || 0}
        />
      ))}
    </div>
  );
};

export default ProductList;
