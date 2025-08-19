import React from 'react';
import { useCart } from './CartContent';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, updateQuantity } = useCart();
  const imagepath = 'https://leah2.pythonanywhere.com/static/images/'; // Base URL for images

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.product_cost * item.quantity,
    0
  );

  // Handle removing an item from the cart
  const handleRemove = (id) => {
    removeFromCart(id);
  };

  // Handle quantity change
  const handleQuantityChange = (id, quantity) => {
    if (quantity < 1) {
      removeFromCart(id); // Remove item if quantity is set to 0
    } else {
      updateQuantity(id, quantity);
    }
  };

  return (
    <div className="container my-5">
      <h3 className="mb-4">Your Cart</h3>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/">Shop now</Link>.</p>
      ) : (
        <>
          <ul className="list-group mb-4">
            {cartItems.map((item) => (
              <li
                key={item.id}
                className="list-group-item d-flex align-items-center"
              >
                <img
                  src={imagepath + item.product_photo}
                  alt={item.product_name}
                  className="me-3"
                  style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                />
                <div className="flex-grow-1">
                  <h5>{item.product_name}</h5>
                  <p className="mb-1 text-muted">{item.product_description}</p>
                  <p className="mb-1">
                    <strong>KSH{item.product_cost.toFixed(2)} x {item.quantity}</strong>
                  </p>
                  <div className="d-flex align-items-center">
                    <button
                      className="btn btn-outline-secondary btn-sm me-2"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      className="form-control w-25"
                      value={item.quantity}
                      min="1"
                      onChange={(e) =>
                        handleQuantityChange(item.id, parseInt(e.target.value) || 1)
                      }
                    />
                    <button
                      className="btn btn-outline-secondary btn-sm ms-2"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="text-end">
                  <strong>KSH{(item.product_cost * item.quantity).toFixed(2)}</strong>
                  <button
                    className="btn btn-danger btn-sm ms-3"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="d-flex justify-content-between align-items-center">
            <strong>Total: KSH{totalPrice.toFixed(2)}</strong>
            <Link to="/makepayment" className="btn btn-primary">
              Proceed to Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;