import React from 'react';
import { useApp } from './AppContext';

const ProductDetail = () => {
  const { selectedProduct, setCurrentPage, addToCart, cart } = useApp();

  if (!selectedProduct) {
    return <div>Không tìm thấy sản phẩm</div>;
  }

  const isInCart = cart.includes(selectedProduct.id.toString());

  const handleAddToCart = () => {
    if (!isInCart) {
      addToCart(selectedProduct.id.toString());
      alert('Đã thêm vào giỏ hàng!');
    }
  };

  return (
    <div>
      <button onClick={() => setCurrentPage('home')}>← Quay lại</button>
      
      <div>
        <img src={selectedProduct.image} alt={selectedProduct.title} width="400" />
        
        <div>
          <h1>{selectedProduct.title}</h1>
          <p>${selectedProduct.price}</p>
          <p>{selectedProduct.description}</p>
          <p>Danh mục: {selectedProduct.category}</p>
          
          <button onClick={handleAddToCart} disabled={isInCart}>
            {isInCart ? 'Đã có trong giỏ hàng' : 'Thêm vào giỏ hàng'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
