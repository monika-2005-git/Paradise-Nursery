
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeItem,
  updateQuantity
} from './CartSlice';

function CartItem() {
  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const totalItems = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const increaseQuantity = (item) => {
    dispatch(updateQuantity({
      id: item.id,
      quantity: item.quantity + 1
    }));
  };

  const decreaseQuantity = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({
        id: item.id,
        quantity: item.quantity - 1
      }));
    } else {
      dispatch(removeItem(item.id));
    }
  };

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      <h3>Total Items: {totalItems}</h3>

      {items.length === 0 ? (
        <div>
          <h2>Your cart is empty!</h2>
          <p>Please add some beautiful plants.</p>
        </div>
      ) : (
        <>
          {items.map(item => (
            <div className="cart-item" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                width="120"
              />

              <div>
                <h2>{item.name}</h2>

                <p>Price: ₹{item.price}</p>

                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>

                <div>
                  <button onClick={() => decreaseQuantity(item)}>
                    -
                  </button>

                  <span> {item.quantity} </span>

                  <button onClick={() => increaseQuantity(item)}>
                    +
                  </button>
                </div>

                <button
                  onClick={() => dispatch(removeItem(item.id))}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Total Amount: ₹{totalAmount}</h2>
            <button onClick={() => alert('Thank you for shopping with Paradise Nursery!')}>
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;
