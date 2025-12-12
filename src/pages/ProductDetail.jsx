import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeftIcon, ShoppingCartIcon } from 'lucide-react';
import { getProductById, reduceStock } from '../services/api';
import QuantitySelector from '../components/QuantitySelector';

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (id) {
          const productData = await getProductById(parseInt(id));
          setProduct(productData);
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
        navigate('/');
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleAddToCart = async () => {
    if (product) {
      try {
        
        const updatedProduct = await reduceStock(product.id, quantity);
        
        
        setProduct(updatedProduct);
        
        
        addToCart(updatedProduct, quantity);
        alert(`Added ${quantity} ${updatedProduct.name} to cart!`);
      } catch (error) {
        alert(error.message);
      }
    }
  };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p>Loading product...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        className="flex items-center text-blue-600 hover:underline mb-6"
        onClick={() => navigate(-1)}
      >
        <ArrowLeftIcon className="h-4 w-4 mr-1" />
        Back to products
      </button>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="md:flex">

          <div className="md:w-1/2 flex justify-center items-center">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="max-h-96 w-auto object-cover"
            />
          </div> 

          <div className="p-6 md:w-1/2">
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              {product.name}
            </h1>
            <p className="text-blue-600 text-2xl font-bold mb-4">
              ${product.price.toFixed(2)}
            </p>
            <div className="mb-6">
              <h2 className="text-lg font-semibold mb-2">Description</h2>
              <p className="text-gray-700">{product.description}</p>
            </div>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold">Quantity</h2>
                <span className="text-sm text-gray-500">
                  {product.stock} items available
                </span>
              </div>
              <QuantitySelector
                quantity={quantity}
                setQuantity={setQuantity}
                maxQuantity={product.stock}
              />
            </div>

            <button
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
              onClick={handleAddToCart}
            >
              <ShoppingCartIcon className="h-5 w-5 mr-2" />
              Add to Cart
            </button>
            
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex items-center mb-2">
                <div className="w-1/2">
                  <span className="text-gray-600">Category:</span>
                  <span className="ml-2 text-gray-800 capitalize">
                    {product.category}
                  </span>
                </div>
                <div className="w-1/2">
                  <span className="text-gray-600">Stock:</span>
                  <span className="ml-2 text-gray-800">{product.stock}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;