import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Checkout from './pages/Checkout';
import { AuthProvider } from './context/AuthContext';
import AdminDashboard from './pages/AdminDashboard';


const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product, quantity) => {
    const existingItem = cartItems.find(
      (item) => item.product.id === product.id
    );
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { product, quantity }]);
    }
  };

  const updateCartItemQuantity = (productId, newQuantity) => {
    setCartItems(
      cartItems.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const removeCartItem = (productId) => {
    setCartItems(cartItems.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <AuthProvider clearCartOnLogout={clearCart}>
      <Router>
        <div className="flex flex-col min-h-screen bg-gray-50">
          <Navbar cartItemsCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
          <main className="flex-grow w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/product/:id"
                element={<ProductDetail addToCart={addToCart} />}
              />
              <Route
                path="/cart"
                element={
                  <Cart
                    cartItems={cartItems}
                    onUpdateQuantity={updateCartItemQuantity}
                    onRemoveItem={removeCartItem}
                  />
                }
              />
              <Route path="/login" element={<Login />} />
              <Route
                path="/checkout"
                element={
                  <Checkout 
                    cartItems={cartItems} 
                    onClearCart={clearCart} 
                  />
                }
              />

             <Route path="/admin" element={
              <AdminDashboard 
                cartItems={cartItems} 
                onClearCart={clearCart} 
              />
              } 
              />

            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;
