import React from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from './CartSlice';

const products = [
  {
    id: 1,
    name: 'Snake Plant',
    price: 250,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  },
  {
    id: 2,
    name: 'Peace Lily',
    price: 350,
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  },
  {
    id: 3,
    name: 'Money Plant',
    price: 150,
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6'
  },
  {
    id: 4,
    name: 'Aloe Vera',
    price: 200,
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09'
  }
];

function ProductList() {
  const dispatch = useDispatch();

  return (
    <div id="products">
      <h1>Our Beautiful Plants</h1>

      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              width="150"
            />

            <h2>{product.name}</h2>
            <p>Price: ₹{product.price}</p>

            <button
              onClick={() => dispatch(addItem(product))}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
