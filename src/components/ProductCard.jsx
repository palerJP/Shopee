import React from "react";

const ProductCard = ({ product, onClick, addToCart, soldCount }) => {
  return (
    <div
      className="bg-white border border-neutral-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
      onClick={() => onClick(product)}
    >
      <div className="w-full h-48 bg-neutral-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="object-contain h-full transition-transform duration-300 hover:scale-105"
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h2 className="text-sm font-medium text-neutral-800 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-xs text-neutral-500">{product.brand}</p>

        <div className="flex items-center gap-2 text-sm font-bold text-red-500">
          ₱{product.price}
          {product.discountPercentage > 0 && (
            <span className="bg-red-100 text-red-600 text-xs font-semibold px-1.5 py-0.5 rounded">
              -{product.discountPercentage}%
            </span>
          )}
        </div>

        <div className="text-xs text-neutral-500">
          Rating: {product.rating} ★ | Stock: {product.stock} | Sold:{" "}
          {soldCount}
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product);
          }}
          className="mt-2 py-1.5 bg-orange-500 text-white text-sm font-semibold rounded hover:bg-orange-600 transition-colors"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
