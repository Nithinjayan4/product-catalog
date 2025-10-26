import React from 'react'
import { useCart } from '../Context/CartContext';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="navbar">
      <h2>🛍️ MyShop</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
      </div>
    </nav>
  );
}

export default Navbar