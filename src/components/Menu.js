import React from 'react';

const Menu = ({ addToCart }) => {
  const sweets = [
    { id: 1, name: 'Chocolate Truffle', price: 2.50, type: 'sweet', time: 2 },
    { id: 2, name: 'Fruit Gummies', price: 1.80, type: 'sweet', time: 1 },
    { id: 3, name: 'Caramel Popcorn', price: 3.00, type: 'sweet', time: 3 },
    { id: 4, name: 'Cotton Candy', price: 2.00, type: 'sweet', time: 2 },
    { id: 5, name: 'Lollipop', price: 1.50, type: 'sweet', time: 1 },
    { id: 6, name: 'Macarons', price: 3.50, type: 'sweet', time: 4 },
    { id: 7, name: 'Fudge Brownie', price: 2.80, type: 'sweet', time: 3 }
  ];

  const drinks = [
    { id: 8, name: 'Milkshake', price: 4.50, type: 'drink', time: 4 },
    { id: 9, name: 'Fresh Lemonade', price: 3.00, type: 'drink', time: 2 },
    { id: 10, name: 'Iced Coffee', price: 3.50, type: 'drink', time: 3 },
    { id: 11, name: 'Fruit Smoothie', price: 4.00, type: 'drink', time: 3 },
    { id: 12, name: 'Hot Chocolate', price: 2.80, type: 'drink', time: 2 }
  ];

  return (
    <div className="menu">
      <section className="menu-section">
        <h2>🍭 Sweets</h2>
        <div className="items-grid">
          {sweets.map(item => (
            <div key={item.id} className="menu-item">
              <h3>{item.name}</h3>
              <p className="price">${item.price}</p>
              <p className="time">⏱️ {item.time} min</p>
              <button 
                className="add-button"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="menu-section">
        <h2>🥤 Drinks</h2>
        <div className="items-grid">
          {drinks.map(item => (
            <div key={item.id} className="menu-item">
              <h3>{item.name}</h3>
              <p className="price">${item.price}</p>
              <p className="time">⏱️ {item.time} min</p>
              <button 
                className="add-button"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Menu;