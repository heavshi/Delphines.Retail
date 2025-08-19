import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

const Signin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const formdata = new FormData();
      formdata.append("email", email);
      formdata.append("password", password);
      const response = await axios.post("https://leah2.pythonanywhere.com/api/signin", formdata);

      setLoading(false);
      setSuccess(response.data.message);

      if (response.data.user) {
        localStorage.setItem("User", JSON.stringify(response.data.user));
        navigate("/");
      }
    } catch (error) {
      setLoading(false);
      if (error.response?.data?.message) {
        setError(error.response.data.message);
      } else {
        setError(error.message);
      }
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/images/bk.webp')", // ✅ Your background image path here
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex', 
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div className="col-md-6 card shadow p-4 text-start" style={{ backgroundColor: 'rgba(255, 255, 255, 0.95)', borderRadius: '10px' }}>
        <center><h1>Sign In</h1><br /></center>
        {loading && <h2 className="text-warning">Please wait...</h2>}
        {success && <h2 className="text-success">{success}</h2>}
        {error && <h2 className="text-danger">{error}</h2>}
        <form onSubmit={submit}>
          <input
            type="email"
            required
            placeholder="Email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          /><br />
          <input
            type="password"
            required
            placeholder="Password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br />
          <input
            type="submit"
            value={loading ? "Signing in..." : "Sign In"}
            className="btn btn-secondary w-100"
            disabled={loading}
          />
          <Link to="/Signup" className="d-block mt-2">Don't have an account? Sign Up</Link>
        </form>
      </div>
    </div>
  );
};

export default Signin;
