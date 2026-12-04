
import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div>
      {page === 'home' && (
        <div className="landing-page">
          <div className="landing-content">
            <h1>Paradise Nursery</h1>
            <h2>Welcome to Paradise Nursery</h2>
            <p>
              Bring Nature Into Your Home!
              Discover beautiful indoor and outdoor plants.
            </p>
            <button onClick={() => setPage('products')}>
              Get Started
            </button>
          </div>
        </div>
      )}

      {page === 'products' && (
        <div>
          <nav>
            <h2>Paradise Nursery</h2>
            <button onClick={() => setPage('home')}>Home</button>
            <button onClick={() => setPage('cart')}>Shopping Cart</button>
          </nav>
          <ProductList />
        </div>
      )}

      {page === 'cart' && (
        <div>
          <nav>
            <h2>Paradise Nursery</h2>
            <button onClick={() => setPage('products')}>
              Continue Shopping
            </button>
          </nav>
          <CartItem />
        </div>
      )}
    </div>
  );
}

export default App;
