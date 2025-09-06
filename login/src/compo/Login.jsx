import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FaGoogle, FaFacebook, FaTwitter } from 'react-icons/fa';
import bg from '../assets/images/registerbackgrnd.jpg';

function Login() {
  const [newEmail, setNewEmail] = useState('');
  const [newPass, setNewPass] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  function click(e) {
    e.preventDefault();
    const storedData = JSON.parse(localStorage.getItem('users'));

    if (storedData?.email === newEmail && storedData?.pass === newPass) {
      localStorage.setItem('isLoggedIn', 'true');
      navigate('/home');
      setNewEmail('');
      setNewPass('');
    } else {
      setError(' Invalid email or password');
    }
  }

  return (
    <div
      style={{
        background: `url(${bg}) no-repeat center center/cover`,
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}
    >
      <div className="bg-white p-4 rounded-4 shadow-lg w-100" style={{ maxWidth: '500px',opacity:"0.5" }}>
        <h2 className="text-center mb-4 text-primary">Login</h2>

        {error && (
          <div className="alert alert-danger text-center" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={click}>
          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Password"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Submit
          </button>
        </form>

        <div className="text-center">
          Don’t have an account?{' '}
          <Link to="/" className="text-decoration-none text-primary fw-semibold">
            Register here
          </Link>

          <hr />
          <p className="mb-2">or continue with</p>

          <div className="d-flex justify-content-center gap-4">
            <FaGoogle style={{ color: '#DB4437', fontSize: '1.8rem', cursor: 'pointer' }} title="Google" />
            <FaFacebook style={{ color: '#3b5998', fontSize: '1.8rem', cursor: 'pointer' }} title="Facebook" />
            <FaTwitter style={{ color: '#1DA1F2', fontSize: '1.8rem', cursor: 'pointer' }} title="Twitter" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
