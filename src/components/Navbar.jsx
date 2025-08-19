import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa'; 
import { useCart } from './CartContent';

const Navbar = () => {
  const { cartItems } = useCart();
  const loggeduser = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handlelogout = () => {
    localStorage.removeItem("User");
    navigate("/signin");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid bg-danger-subtle">
        <Link to="/" className="navbar-brand text-info d-flex align-items-center">
          <img src="/l2.png" alt="Logo" className="me-2" style={{ height: "40px" }} />Delphine
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active text-secondary" to="/signup">Signup</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary" to="/signin">Signin</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary" to="/Addproducts">Add products</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-secondary" to="/">Get Products</Link>
            </li>
          </ul>
        </div>

        {/* Right hand of navbar */}
        <div className="ms-auto d-flex align-items-center gap-3">
          {loggeduser ? (
            <div className="navbar-nav d-flex align-items-center gap-2">
              <span className="text-success">Welcome, {loggeduser.username}</span>
              <button className="btn btn-outline-secondary" onClick={handlelogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar-nav">
              {/* You can optionally show login/signup links here */}
            </div>
          )}

          {/* Cart icon */}
          <Link to="/cart" className="btn btn-outline-success position-relative">
            <FaShoppingCart size={24} />
            {cartItems.length > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{ fontSize: '0.75rem' }}
              >
                {cartItems.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
