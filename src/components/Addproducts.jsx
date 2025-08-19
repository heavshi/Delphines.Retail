import React, { useState } from 'react';
import axios from 'axios';

const Addproducts = () => {
  const [product_name, setProductName] = useState("");
  const [product_description, setProductDescription] = useState("");
  const [product_cost, setProductCost] = useState("");
  const [product_photo, setProductPhoto] = useState(null);

  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setLoading("Please wait...");
    setSuccess("");
    setError("");

    try {
      const formdata = new FormData();
      formdata.append("product_name", product_name);
      formdata.append("product_description", product_description);
      formdata.append("product_cost", product_cost);
      formdata.append("product_photo", product_photo);

      const response = await axios.post("https://leah2.pythonanywhere.com/api/addproduct", formdata);
      setLoading("");
      setSuccess(response.data.message);

      // Reset form fields
      setProductName("");
      setProductDescription("");
      setProductCost("");
      setProductPhoto(null);
    } catch (error) {
      setLoading("");
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <div
      style={{
        backgroundImage:  "url('/images/bk.webp')", 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
      }}
    >
      <div
        className='col-md-6 card shadow p-4'
        style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: '10px' }}
      >
        <form onSubmit={submit}>
          <center><h3>Add Product</h3></center>
          <h2 className="text-warning">{loading}</h2>
          <h2 className="text-success">{success}</h2>
          <h2 className="text-danger">{error}</h2>

          <label>Product Name</label>
          <input
            type="text"
            placeholder="Enter Product Name"
            className="form-control w-100"
            value={product_name}
            onChange={(e) => setProductName(e.target.value)}
            required
          /><br />

          <label>Product Description</label>
          <input
            type="text"
            placeholder="Describe your Product"
            className="form-control w-100"
            value={product_description}
            onChange={(e) => setProductDescription(e.target.value)}
            required
          /><br />

          <label>Product Cost</label>
          <input
            type="text"
            placeholder="Enter Product Cost"
            className="form-control w-100"
            value={product_cost}
            onChange={(e) => setProductCost(e.target.value)}
            required
          /><br />

          <label>Product Photo</label>
          <input
            type="file"
            className="form-control w-100"
            onChange={(e) => setProductPhoto(e.target.files[0])}
            required
            accept="image/*"
          /><br />

          {product_photo && (
            <div className="text-center mb-3">
              <img
                src={URL.createObjectURL(product_photo)}
                alt="Preview"
                className="img-fluid"
                style={{ maxHeight: '200px' }}
              />
            </div>
          )}

          <input type="submit" value="Add Product" className="btn btn-secondary w-100" />
        </form>
      </div>
    </div>
  );
};

export default Addproducts;
