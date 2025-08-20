import React from 'react';
import { useApp } from './AppContext';

const Header = () => {
  const { user, logout, setCurrentPage, cart } = useApp();

  if (!user) return null;

  return (
    <div>
      <h1 onClick={() => setCurrentPage('home')}>Mini Shop</h1>
      <button onClick={() => setCurrentPage('cart')}>
        Giỏ hàng ({cart.length})
      </button>
      <span>Xin chào, {user.name}</span>
      <button onClick={logout}>Đăng xuất</button>
    </div>
  );
};

export default Header;