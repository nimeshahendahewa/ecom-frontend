import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) =>{
  
  return (
    <Link
      to={`/product/${product.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
    >

      <div className="h-48 overflow-hidden">
        <img
          src={product.imageUrl }
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" 
        />
      </div>
      
      <div className="p-4">

        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-blue-600 font-bold">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-sm text-gray-500 capitalize">
            {product.category}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;