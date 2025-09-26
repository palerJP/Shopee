import React from 'react';

const ProductDetail = ({ product, soldCount, addToCart }) => {
  const stockColor = product.stock < 10 ? 'text-red-500' : 'text-green-500';

  return (
    <div className="bg-white rounded-md border border-neutral-200 shadow-sm p-8">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-auto rounded-md object-cover border border-neutral-200"
            onError={(e) => { 
              e.target.onerror = null; 
              e.target.src = "https://placehold.co/800x600/e5e5e5/9ca3af?text=Image+Not+Found"; 
            }}
          />
          <div className="grid grid-cols-4 gap-2 mt-4">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${product.title} image ${index + 1}`}
                className="w-full h-auto rounded-sm object-cover cursor-pointer transition-all duration-200 opacity-70 hover:opacity-100 border border-neutral-200"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/150x150/e5e5e5/9ca3af?text=Image";
                }}
              />
            ))}
          </div>
        </div>
        <div className="flex-1 space-y-4">
          <h2 className="text-3xl font-bold text-neutral-900">{product.title}</h2>
          <p className="text-sm text-neutral-500">{product.brand} - {product.category}</p>
          <div className="flex items-baseline">
            <span className="text-3xl font-bold text-neutral-900">
              ${(product.price * (1 - product.discountPercentage / 100)).toFixed(2)}
            </span>
            {product.discountPercentage > 0 && (
              <span className="text-lg text-neutral-400 line-through ml-2">
                ${product.price.toFixed(2)}
              </span>
            )}
            {product.discountPercentage > 0 && (
              <span className="text-sm font-medium text-red-500 ml-2">
                ({product.discountPercentage}% off)
              </span>
            )}
          </div>
          <p className="text-neutral-700 leading-relaxed">{product.description}</p>
          <div className="space-y-2 text-sm">
            <p className="text-neutral-600">
              Rating: <span className="text-yellow-500">
                {"★".repeat(Math.round(product.rating))}
              </span> {product.rating} / 5
            </p>
            <p className="text-neutral-600">Stock: <span className={stockColor}>{product.stock}</span></p>
            <p className="text-neutral-600">Sold: <span className="text-neutral-900 font-medium">{soldCount}</span></p>
          </div>
          <button
            onClick={() => addToCart(product)}
            className="w-full py-2.5 px-4 rounded-md text-base font-medium transition-all duration-300 bg-neutral-900 text-white hover:bg-neutral-800"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
