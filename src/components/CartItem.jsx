import React from 'react'

const CartItem = ({ item, onRemove }) => {
  return (
    <div className="cart-item">
      <img src={item.image} alt={item.title} />
      <div>
        <h4>{item.title}</h4>
        <p>Qty: {item.qty}</p>
        <p>Price: 💲{(item.price * item.qty).toFixed(2)}</p>
        <button onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
}

export default CartItem