import React from 'react'
import { useCart } from '../Context/CartContext';
import { Link } from 'react-router-dom';

const ProductCart = ({ product }) => {
 const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h4>{product.title.slice(0, 25)}...</h4>
      <p>💲{product.price}</p>
      <div>
        <button onClick={() => addToCart(product)}>Add to Cart</button>
        <Link to={`/product/${product.id}`}>View</Link>
      </div>
    </div>
  );
}
export default ProductCart