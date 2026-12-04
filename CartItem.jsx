import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  removeItem,
  updateQuantity
} from './CartSlice';

function CartItem() {
  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h1>Shopping Cart</h1>

      {items.length === 0 ? (
        <h2>Your cart is empty!</h2>
      ) : (
        items.map(item => (
          <div key={item.id}>
            <h2>{item.name}</h2>

            <p>Price: ₹{item.price}</p>

            <p>Quantity: {item.quantity}</p>

            <button
              onClick={() =>
                dispatch(updateQuantity({
                  id: item.id,
                  quantity: item.quantity + 1
                }))
              }
            >
              +
            </button>

            <button
              onClick={() => {
                if (item.quantity > 1) {
                  dispatch(updateQuantity({
                    id: item.id,
                    quantity: item.quantity - 1
                  }));
                }
              }}
            >
              -
            </button>

            <button
              onClick={() => dispatch(removeItem(item.id))}
            >
              Remove
            </button>

            <p>
              Subtotal: ₹{item.price * item.quantity}
            </p>
          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default CartItem;
