import React from 'react';
import { ArrowLeftIcon, ShoppingBagIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import QuantitySelector from '../components/QuantitySelector';
import { reduceStock, increaseStock } from '../services/api';

const Cart = ({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  
}) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const tax = subtotal * 0.1; 
  const total = subtotal + tax;

  const handleCheckout = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login');
    }
  };

   const updateCartItemQuantity = async (productId, newQuantity) => {
    const item = cartItems.find(item => item.product.id === productId);
    if (!item) return;

    const quantityDifference = newQuantity - item.quantity;

    try {
      if (quantityDifference > 0) {
        
        await reduceStock(productId, quantityDifference);
      } else if (quantityDifference < 0) {
        
        await increaseStock(productId, -quantityDifference);
      }

      
      onUpdateQuantity(productId, newQuantity);
    } catch (error) {
      alert(error.message);
    }
  };

  const removeCartItem = async (productId) => {
    const item = cartItems.find(item => item.product.id === productId);
    if (!item) return;

    try {
      
      await increaseStock(productId, item.quantity);
      
      
      onRemoveItem(productId);
    } catch (error) {
      alert(error.message);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-md mx-auto">
          <ShoppingBagIcon className="h-16 w-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Your cart is empty
          </h2>
          <button
            className="text-blue-600 hover:underline flex items-center justify-center mx-auto"
            onClick={() => navigate('/')}
          >
            <ArrowLeftIcon className="h-4 w-4 mr-1" />
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <button
        className="flex items-center text-blue-600 hover:underline mb-6"
        onClick={() => navigate('/')}
      >
        <ArrowLeftIcon className="h-4 w-4 mr-1" />
        Continue Shopping
      </button>

      <div className="flex flex-col lg:flex-row gap-8">        
        <div className="flex-grow">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">
            Shopping Cart
          </h1>
          <div className="bg-white rounded-lg shadow-md">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex flex-col sm:flex-row items-center gap-4 p-4 border-b border-gray-200">
                <div className="w-24 h-24 flex-shrink-0">
                  <img
                    src={item.product.imageUrl}
                    alt={item.product.name}
                    className="w-full h-full object-cover rounded-md"
                  />
                </div>                
                <div className="flex-grow">
                  <h3 className="text-lg font-semibold text-gray-800">{item.product.name}</h3>
                  <p className="text-sm text-gray-500 capitalize">{item.product.category}</p>
                  <div className="mt-2 text-blue-600 font-bold">
                    ${item.product.price.toFixed(2)}
                  </div>
                </div>                
                <div className="flex items-center gap-4">
                  <QuantitySelector
                    quantity={item.quantity}
                    setQuantity={(quantity) => updateCartItemQuantity(item.product.id, quantity)}
                    maxQuantity={item.product.stock+ item.quantity} 
                  />
                  <button
                    onClick={() => removeCartItem(item.product.id)}
                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    Remove
                  </button>
                </div>                
                <div className="text-right min-w-[100px]">
                  <div className="text-sm text-gray-500">Subtotal</div>
                  <div className="font-bold text-gray-800">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="w-full lg:w-80">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Order Summary
            </h2>
            <div className="space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between font-bold text-gray-800">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
            <button 
              onClick={handleCheckout}
              className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors mt-6"
            >
              {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
            </button>
            {!isAuthenticated && (
              <p className="text-sm text-gray-500 text-center mt-2">
                Please login to continue with checkout
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
