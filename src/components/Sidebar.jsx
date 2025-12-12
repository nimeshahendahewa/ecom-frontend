import React from 'react';

const Sidebar = ({
    categories,
    selectedCategory,
    onCategoryChange,
    
}) => {

  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
  
      <div className="mb-4">
        <h3 className="text-md font-medium mb-2">Categories</h3>

        <ul className="space-y-1">
          {categories.map((category) => (
            <li key={category}>
              <button
                className={`w-full text-left py-1 px-2 rounded-md 
                  ${selectedCategory === category ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100'}`}
                onClick={() => onCategoryChange(category)}
              >
                {category === 'All'
                  ? 'All Categories'
                  : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;