import React, { useEffect, useState } from 'react';
import { getProducts, getCategories } from '../services/api';
import ProductGrid from '../components/ProductGrid';
import Sidebar from '../components/Sidebar';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  

   useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);

        setProducts(productsData);
        setFilteredProducts(productsData);          

        const categoryNames = ['All Categories', ...categoriesData.map((c) => c.name)];
        setCategories(categoryNames);

      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);


  useEffect(() => {
    let filtered = products;    
    
    if (selectedCategory !== 'All Categories') {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory.toLowerCase()
      );
    }
          
    setFilteredProducts(filtered);
    
  }, [selectedCategory, products]);


  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        <div className="w-full md:w-64">  
          <Sidebar
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}                    
          />

        </div>
        <div className="flex-1">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">
              {selectedCategory === 'All Categories'
                ? 'All Products'
                : selectedCategory}
            </h1>
            <p className="text-gray-600 mt-2">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'product' : 'products'} found
            </p>
          </div>

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-lg"> </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
