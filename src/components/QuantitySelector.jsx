import React from 'react';
import { PlusIcon, MinusIcon } from 'lucide-react';

const QuantitySelector = ({ 
    quantity, 
    setQuantity, 
    maxQuantity }) => {

  const increment = () => {
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  const decrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="flex items-center border border-gray-300 rounded-md w-32">
      
      <button
        className="px-3 py-1 text-gray-600 hover:text-gray-800 disabled:text-gray-300"
        onClick={decrement}
        disabled={quantity <= 1}
      >
        <MinusIcon className="h-4 w-4" />
      </button>

      <div className="flex-1 text-center">

        <input
          
          min={1}
          max={maxQuantity}
          value={quantity}
          onChange={(e) => {
            const value = parseInt(e.target.value);
            if (!isNaN(value) && value >= 1 && value <= maxQuantity) {
              setQuantity(value);
            }
          }}
          className="w-full text-center focus:outline-none"
        />
       </div> 
      
      <button
        className="px-3 py-1 text-gray-600 hover:text-gray-800 disabled:text-gray-300"
        onClick={increment}
        disabled={quantity >= maxQuantity}
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default QuantitySelector;