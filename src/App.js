import React, { useState, useEffect } from 'react';
import QRScanner from './components/QRScanner';
import Menu from './components/Menu';
import Cart from './components/Cart';
import Game from './components/Game';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentView, setCurrentView] = useState('menu');
  const [cart, setCart] = useState([]);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [estimatedTime, setEstimatedTime] = useState(null);

  // Mock QR code validation
  const handleQRScan = (result) => {
    // In real app, validate against your QR code data
    if (result) {
      setIsAuthenticated(true);
    }
  };

  const addToCart = (item) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prevCart.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [...prevCart, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const calculateTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const calculateEstimatedTime = () => {
    const baseTime = 5; // 5 minutes base
    const itemTime = cart.reduce((time, item) => time + (item.quantity * 2), 0);
    return baseTime + itemTime;
  };

  const submitOrder = () => {
    const time = calculateEstimatedTime();
    setEstimatedTime(time);
    setOrderSubmitted(true);
    setCart([]);
  };

  if (!isAuthenticated) {
    return <QRScanner onScan={handleQRScan} />;
  }

  return (
    <div className="App">
      <header className="app-header">
        <h1>🍬 Sweet Delights 🍬</h1>
        <nav className="nav">
          <button 
            className={currentView === 'menu' ? 'active' : ''}
            onClick={() => setCurrentView('menu')}
          >
            Menu
          </button>
          <button 
            className={currentView === 'cart' ? 'active' : ''}
            onClick={() => setCurrentView('cart')}
          >
            Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
          </button>
          {orderSubmitted && (
            <button 
              className={currentView === 'game' ? 'active' : ''}
              onClick={() => setCurrentView('game')}
            >
              Play Game
            </button>
          )}
        </nav>
      </header>

      <main className="main-content">
        {currentView === 'menu' && (
          <Menu addToCart={addToCart} />
        )}
        
        {currentView === 'cart' && (
          <Cart 
            cart={cart}
            updateQuantity={updateQuantity}
            removeFromCart={removeFromCart}
            total={calculateTotal()}
            estimatedTime={calculateEstimatedTime()}
            onSubmitOrder={submitOrder}
          />
        )}

        {orderSubmitted && currentView === 'game' && (
          <Game estimatedTime={estimatedTime} />
        )}

        {orderSubmitted && currentView !== 'game' && (
          <div className="order-confirmation">
            <h2>🎉 Order Confirmed! 🎉</h2>
            <p>Estimated waiting time: <strong>{estimatedTime} minutes</strong></p>
            <p>While you wait, why not play a game?</p>
            <button 
              className="game-button"
              onClick={() => setCurrentView('game')}
            >
              Play Game
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;