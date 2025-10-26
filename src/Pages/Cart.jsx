import React from 'react'
import { useCart } from '../Context/CartContext';
import CartItem from '../components/CartItem';

const Cart = () => {
   const { cart, total, removeFromCart, clearCart } = useCart();

  if (cart.length === 0) return <p>Your cart is empty 🛒</p>;

  return (
    <div className="cart-page">
      <h2>Your Cart</h2>
      {cart.map(item => (
        <CartItem key={item.id} item={item} onRemove={removeFromCart} />
      ))}
      <h3>Total: 💲{total.toFixed(2)}</h3>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}

export default Cart