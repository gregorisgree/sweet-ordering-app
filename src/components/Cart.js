import React from 'react';

const Cart = ({ cart, updateQuantity, removeFromCart, total, estimatedTime, onSubmitOrder }) => {
  if (cart.length === 0) {
    return (
      <div className="cart empty-cart">
        <h2>Your Cart</h2>
        <p>Your cart is empty. Add some sweet treats! 🍬</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Your Order</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-info">
              <h3>{item.name}</h3>
              <p className="price">${item.price} each</p>
            </div>
            
            <div className="quantity-controls">
              <button 
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="quantity-btn"
              >
                -
              </button>
              <span className="quantity">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="quantity-btn"
              >
                +
              </button>
            </div>
            
            <div className="item-total">
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            
            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <div className="summary-row">
          <span>Total Items:</span>
          <span>{cart.reduce((total, item) => total + item.quantity, 0)}</span>
        </div>
        <div className="summary-row">
          <span>Estimated Time:</span>
          <span>{estimatedTime} minutes</span>
        </div>
        <div className="summary-row total">
          <span>Total Amount:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <button 
        className="submit-order-btn"
        onClick={onSubmitOrder}
      >
        Place Order 🎉
      </button>
    </div>
  );
};

export default Cart;