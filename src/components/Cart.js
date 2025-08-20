import React, { useState, useEffect } from 'react';
import { useApp } from './AppContext';

const Cart = () => {
  const { cart, setCurrentPage, removeFromCart } = useApp();
  const [cartProducts, setCartProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (cart.length === 0) {
      setCartProducts([]);
      setLoading(false);
      return;
    }

    Promise.all(
      cart.map(productId => 
        fetch(`https://fakestoreapi.com/products/${productId}`)
          .then(res => res.json())
      )
    )
    .then(products => {
      setCartProducts(products);
      setLoading(false);
    })
    .catch(err => {
      console.error('Lỗi khi tải giỏ hàng:', err);
      setLoading(false);
    });
  }, [cart]);

  const totalPrice = cartProducts.reduce((sum, product) => sum + product.price, 0);

  const handleRemoveItem = (productId) => {
    removeFromCart(productId.toString());
  };

  if (loading) {
    return <div>Đang tải giỏ hàng...</div>;
  }

  return (
    <div>
      <button onClick={() => setCurrentPage('home')}>← Tiếp tục mua sắm</button>
      
      <h2>Giỏ hàng của bạn</h2>
      
      {cart.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        <>
          {cartProducts.map(product => (
            <div key={product.id}>
              <img src={product.image} alt={product.title} width="80" height="80" />
              <div>
                <h4>{product.title}</h4>
                <p>${product.price}</p>
                <button onClick={() => handleRemoveItem(product.id)}>Xóa</button>
              </div>
            </div>
          ))}
          
          <div>
            <h3>Tổng tiền: ${totalPrice.toFixed(2)}</h3>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;