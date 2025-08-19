import React, { useState } from 'react';
import axios from 'axios';
import { useCart } from './CartContent';  // import your cart context

const Mpesapayment = () => {
  const { cartItems } = useCart();  // get all items in cart

  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  if (cartItems.length === 0) {
    return (
      <div className="container mt-5">
        <h3 className="text-danger">Your cart is empty. Please add products before checking out.</h3>
      </div>
    );
  }

  const submit = async (e) => {
    e.preventDefault();
    setLoading("please wait");
    try {
      const formdata = new FormData();

      // example: total amount by summing all products
      const totalAmount = cartItems.reduce(
        (total, item) => total + item.product_cost * item.quantity,
        0
      );

      formdata.append("amount", totalAmount);
      formdata.append("phone", phone);
      // optionally append details about the cart if your API supports it

      const response = await axios.post("https://leah2.pythonanywhere.com/api/mpesa_payment", formdata);

      setLoading('');
      setSuccess(response.data.message);
      // optionally clear cart on success
    } catch (error) {
      setLoading('');
      setError(error.message);
    }
  };

  return (
    <div>
      <h2>Make payment - lipa na mpesa</h2>
      <h2 className="text-warning">{loading}</h2>
      <h2 className="text-success">{success}</h2>
      <h2 className="text-danger">{error}</h2>

      <form onSubmit={submit}>
        <div className='row justify-content-center mt-4'>
          <div className='col-md-6 card shadow p-4 text-start'>
            <h3>Order Summary</h3>
            {cartItems.map(item => (
              <div key={item.id} style={{marginBottom: '1rem'}}>
                <h5>{item.product_name} x {item.quantity}</h5>
                <p>{item.product_description}</p>
                <p><b>KSH {item.product_cost * item.quantity}</b></p>
              </div>
            ))}

            <b className="text-warning">Total: KSH {cartItems.reduce((total, item) => total + item.product_cost * item.quantity, 0)}</b> <br />
            <input
              type="number"
              placeholder='(enter number 254xxxxxxxxx)'
              className='form-control'
              onChange={(e) => setPhone(e.target.value)}
              required
            /> <br />
            <input
              type="submit"
              value="Make Payment"
              className="bg bg-info text-light"
            />
          </div>
        </div>
      </form>
    </div>
  );
};

export default Mpesapayment;
