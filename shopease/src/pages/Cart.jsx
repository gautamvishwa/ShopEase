
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

function Cart() {
  const dispatch = useDispatch();

  const items = useSelector((state) => state.cart.items);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="cart-container">
        <h1>Your Shopping Cart</h1>
        <h3>Your cart is empty!</h3>
        <Link to="/products">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h1>Your Shopping Cart</h1>

      {items.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />

          <div className="cart-item-info">
            <h3>{item.title}</h3>

            <p>${item.price}</p>

            <div className="quantity-controls">
              <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => dispatch(increaseQuantity(item.id))}
              >
                +
              </button>
            </div>

            <button
              className="remove-btn"
              onClick={() => dispatch(removeFromCart(item.id))}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="cart-total">
        <h2>Total: ${totalPrice.toFixed(2)}</h2>

        <Link to="/checkout" className="checkout-btn">
          Proceed to Checkout →
        </Link>
      </div>
    </div>
  );
}

export default Cart;
