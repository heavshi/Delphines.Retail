import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Signup = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [strengthLabel, setStrengthLabel] = useState('');
  const [strengthColor, setStrengthColor] = useState('');
  const [loading, setLoading] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const checkStrength = (pwd) => {
    let score = 0;
    if (pwd.length > 5) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;

    if (score <= 1) {
      setStrengthLabel('Weak');
      setStrengthColor('red');
    } else if (score === 2) {
      setStrengthLabel('Medium');
      setStrengthColor('orange');
    } else if (score >= 3) {
      setStrengthLabel('Strong');
      setStrengthColor('green');
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setLoading("Please wait as we upload your data");
    setSuccess("");
    setError("");

    try {
      const formdata = new FormData();
      formdata.append("username", username);
      formdata.append("email", email);
      formdata.append("phone", phone);
      formdata.append("password", password);

      const response = await axios.post("https://leah2.pythonanywhere.com/api/signup", formdata);
      setLoading("");
      setSuccess(response.data.message);
      navigate("/");
    } catch (error) {
      setLoading("");
      setError(error.response?.data?.message || error.message);
    }
  };

  return (
    <div
      style={{
        backgroundImage: "url('/images/bk.webp')",  
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '30px'
      }}
    >
      <div className='col-md-6 card shadow p-4 text-start' style={{ backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: '10px' }}>
        <center><h1>Sign Up</h1><br /></center>

        <h2 className="text-warning">{loading}</h2>
        <h2 className="text-success">{success}</h2>
        <h2 className="text-danger">{error}</h2>

        <form onSubmit={submit}>
          <label>Username</label>
          <input
            type="text"
            placeholder="Enter Username"
            className='form-control'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          /><br />

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            className='form-control'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          /><br />

          <label>Phone</label>
          <input
            type="tel"
            placeholder="Enter Phone Number"
            className='form-control'
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          /><br />

          <label>Password</label>
          <input
            type="password"
            placeholder="Password"
            className='form-control'
            value={password}
            onChange={(e) => {
              const value = e.target.value;
              setPassword(value);
              checkStrength(value);
            }}
            required
          />
          {password && (
            <p style={{ color: strengthColor }}>
              Password Strength: <strong>{strengthLabel}</strong>
            </p>
          )}
          <br />

          <input type="submit" value="Sign Up" className='btn btn-secondary w-100' />
        </form>

        <Link to="/signin" className="d-block mt-3">Already have an account? Click to Sign In</Link>
      </div>
    </div>
  );
};

export default Signup;
