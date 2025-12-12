import React from 'react';

const Footer = () =>  {
  
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          
          <div>
            <h3 className="text-lg font-semibold mb-4">ShopEase</h3>
            <p className="text-gray-300 text-sm">
              Your one-stop shop for all your needs. 
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <a href="/" className="hover:text-white">
                  All Products
                </a>
              </li>
              <li>
                <a href="http://localhost:3000/product/9" className="hover:text-white">
                  new features 
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Discounts
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  FAQs
                </a>
              </li>
            </ul>
          </div>
           
          <div>
            <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4 text-gray-300">
              <a href="https://www.facebook.com/" className="hover:text-white">
                Facebook
              </a>
              <a href="#" className="hover:text-white">
                Twitter
              </a>
              <a href="https://www.instagram.com/accounts/login/?hl=en" className="hover:text-white">
                Instagram
              </a>
            </div> 
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;