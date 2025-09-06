import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import img from "../../src/assets/images/home.png";

const Login = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const navi = useNavigate();

  function gotoSubmit(e) {
    e.preventDefault();
    let sv = JSON.parse(localStorage.getItem("userData"));
    if (sv?.email === email && sv?.password === pass) {
      localStorage.setItem("isLoggedIn", true);
      navi('/home');
      setEmail('');
      setPass('');
    } else {
      alert("Invalid Email or Password");
    }
  }

  return (
    <div
      style={{
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        height: '100vh',
        width: '100vw',
        position: 'relative',
      }}
    >
     

    
      <div className="container d-flex justify-content-center align-items-center h-100" style={{ position: 'relative', zIndex: 1 }}>
        <div className="card p-4 shadow w-100 bg-secondary" style={{ maxWidth: '500px', opacity: 0.95 }}>
          <h3 className="text-center mb-4 text-white">Login</h3>
          <form onSubmit={gotoSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label fs-5 text-white">Email ID:</label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter Email..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="pass" className="form-label fs-5 text-white">Password:</label>
              <input
                type="password"
                className="form-control"
                id="pass"
                placeholder="Enter Password..."
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 fs-5">Submit</button>

            <p className="mt-4 text-center fs-6 text-white">Are You New to Crypto?</p>
            <p className="text-center fs-5">
              <Link to="/register" style={{ textDecoration: "none", color: 'cyan' }}>Register Here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
