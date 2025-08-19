import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ChatbotWrapper from './ChatbotWrapper';
import Footer from './Footer';
import { useCart } from './CartContent';

const Getproducts = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [loading, setLoading] = useState("");
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [visibleCount, setVisibleCount] = useState(10);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const getproducts = async () => {
      setLoading("please wait...");
      try {
        const response = await axios.get("https://leah2.pythonanywhere.com/api/getproducts");
        setProducts(response.data);
        setLoading("");
      } catch (err) {
        setError(err.message);
        setLoading("");
      }
    };
    getproducts();
  }, []);

  const imagepath = "https://leah2.pythonanywhere.com/static/images/";

  const filteredProducts = products.filter(item => {
    const matchesSearch =
      item.product_name.toLowerCase().includes(search.toLowerCase()) ||
      item.product_description.toLowerCase().includes(search.toLowerCase());
    const price = parseFloat(item.product_cost);
    const min = parseFloat(minPrice) || 0;
    const max = parseFloat(maxPrice) || Infinity;
    const inPriceRange = price >= min && price <= max;
    return matchesSearch && inPriceRange;
  });

  const sortedProducts = () => {
    let sorted = [...filteredProducts];
    if (sortOrder === "lowToHigh") {
      sorted.sort((a, b) => a.product_cost - b.product_cost);
    } else if (sortOrder === "highToLow") {
      sorted.sort((a, b) => b.product_cost - a.product_cost);
    }
    return sorted;
  };

  return (
    <div className="row">
      <div
        className="d-flex flex-column align-items-center justify-content-center text-white mb-4"
        style={{
          backgroundImage: "url('/images/bk.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "450px",
          borderRadius: "15px",
        }}
      >
        <h1 className="fw-bold display-5">Welcome to Delphine</h1>
        <p className="lead">Find the best deals on your favorite products</p>
        <div className="row justify-content-center mb-3">
          <div className="col-auto">
            <input
              type="number"
              placeholder="Min Price"
              className="form-control"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <input
              type="number"
              placeholder="Max Price"
              className="form-control"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <select
              className="form-select w-100"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="">Sort by Price</option>
              <option value="lowToHigh">Lowest to Highest</option>
              <option value="highToLow">Highest to Lowest</option>
            </select>
          </div>
        </div>
      </div>

      <br />
      <br />
      <hr />

      <div className="row justify-content-center mt-3 mb-3">
        <input
          type="search"
          className="form-control w-50"
          placeholder="Search"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && <p className="text-center">{loading}</p>}
      {error && <p className="text-danger text-center">{error}</p>}

      {sortedProducts()
        .slice(0, visibleCount)
        .map((product) => (
          <div key={product.id} className="col-md-3 card shadow mb-4 p-3">
            <img
              src={imagepath + product.product_photo}
              alt={product.product_name}
              className="w-100"
              height={300}
            />
            <h3>{product.product_name}</h3>
            <p>{product.product_description}</p>
            <b>KSH{product.product_cost}</b>
            <button
  className="btn btn-outline-info w-100 mb-2"
  onClick={() => {
    addToCart(product);
    console.log("Product added to cart:", product);
  }}
>
  Add to Cart
</button>

<button
  className="btn btn-dark w-100"
  onClick={() => {
    localStorage.setItem('selectedProduct', JSON.stringify(product)); // Save product
    navigate('/makepayment'); // Navigate without state now
  }}
>
              Purchase Now
            </button>
          </div>
        ))}

      {visibleCount < sortedProducts().length && (
        <div className="text-center mb-4">
          <button
            className="btn btn-primary"
            onClick={() => setVisibleCount(visibleCount + 10)}
          >
            Load More Products
          </button>
        </div>
      )}

      <ChatbotWrapper />

      <Footer />
    </div>
  );
};

export default Getproducts;
