import React from 'react';
import { AppProvider, useApp } from './components/AppContext';
import Login from './components/Login';
import Header from './components/Header';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';

const AppContent = () => {
  const { user, currentPage } = useApp();

  if (!user) {
    return <Login />;
  }

  return (
    <div>
      <Header />
      <main>
        {currentPage === 'home' && <Home />}
        {currentPage === 'product-detail' && <ProductDetail />}
        {currentPage === 'cart' && <Cart />}
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;