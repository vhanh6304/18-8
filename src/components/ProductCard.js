import React from 'react';
import { useApp } from './AppContext';

const ProductCard = ({ product }) => {
  const { setCurrentPage, setSelectedProduct } = useApp();

  const handleViewDetail = () => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
  };

  return (
    <div>
      <img src={product.image} alt={product.title} width="200" height="200" />
      <h3>{product.title}</h3>
      <p>${product.price}</p>
      <button onClick={handleViewDetail}>Xem chi tiết</button>
    </div>
  );
};

export default ProductCard;
