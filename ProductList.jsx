
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const products = [
  {
    id: 1,
    name: 'Snake Plant',
    category: 'Air Purifying Plants',
    price: 250,
    description: 'Easy to maintain and improves indoor air quality.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  },
  {
    id: 2,
    name: 'Peace Lily',
    category: 'Air Purifying Plants',
    price: 350,
    description: 'Beautiful flowering plant for indoor spaces.',
    image: 'https://images.unsplash.com/photo-1593691509543-c55fb32e5cee'
  },
  {
    id: 3,
    name: 'Areca Palm',
    category: 'Air Purifying Plants',
    price: 450,
    description: 'A tropical plant that adds freshness to your home.',
    image: 'https://images.unsplash.com/photo-1545241047-6083a3684587'
  },
  {
    id: 4,
    name: 'Lavender',
    category: 'Aromatic Plants',
    price: 300,
    description: 'Aromatic plant known for its relaxing fragrance.',
    image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec'
  },
  {
    id: 5,
    name: 'Jasmine',
    category: 'Aromatic Plants',
    price: 200,
    description: 'Beautiful flowers with a pleasant fragrance.',
    image: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946'
  },
  {
    id: 6,
    name: 'Rosemary',
    category: 'Aromatic Plants',
    price: 180,
    description: 'A fragrant herb suitable for home gardens.',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8'
  },
  {
    id: 7,
    name: 'Aloe Vera',
    category: 'Medicinal Plants',
    price: 200,
    description: 'A popular succulent used in traditional skincare.',
    image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09'
  },
  {
    id: 8,
    name: 'Tulsi',
    category: 'Medicinal Plants',
    price: 150,
    description: 'A traditional medicinal herb for home gardens.',
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6'
  },
  {
    id: 9,
    name: 'Mint',
    category: 'Medicinal Plants',
    price: 120,
    description: 'A refreshing herb that is easy to grow.',
    image: 'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1'
  }
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const categories = [...new Set(
    products.map(product => product.category)
  )];

  return (
    <div className="product-page" id="products">
      <h1>Our Plants Collection</h1>
      <p>Discover the perfect plants for your home!</p>

      {categories.map(category => (
        <section key={category}>
          <h2>{category}</h2>

          <div className="product-list">
            {products
              .filter(product => product.category === category)
              .map(product => {
                const added = cartItems.some(
                  item => item.id === product.id
                );

                return (
                  <div className="product-card" key={product.id}>
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <h3>{product.name}</h3>

                    <p>{product.description}</p>

                    <h4>₹{product.price}</h4>

                    <button
                      onClick={() => dispatch(addItem(product))}
                    >
                      {added ? 'Add More' : 'Add to Cart'}
                    </button>
                  </div>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
