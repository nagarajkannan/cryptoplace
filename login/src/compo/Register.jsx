import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import bg from '../assets/images/registerbackgrnd.jpg'; 
import reg from '../assets/images/registerimage.jpg'

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  function handleRegister() {
    if (!name || !email || !pass || !confirmPass) {
      alert('Please fill all fields');
      return;
    }

    if (pass !== confirmPass) {
      alert('❗ Passwords do not match');
      return;
    }

    localStorage.setItem('users', JSON.stringify({ name, email, pass }));
    alert('Registered Successfully');
    setName('');
    setEmail('');
    setPass('');
    setConfirmPass('');
  }

  return (
    <div
      style={{
        backgroundImage: `url(${bg})`,
           
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div  style={{opacity:"0.6", backgroundColor: '#DBB5B5'}} className="card w-25 shadow-lg p-4 bg-white rounded-4">
       
       
     
        <h2 className="text-center mt-2 text-primary">Registration</h2>

        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="form-label">Confirm Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Confirm your password"
            value={confirmPass}
            onChange={(e) => setConfirmPass(e.target.value)}
          />
        </div>

        <button onClick={handleRegister} className="btn btn-primary w-100">
          Register
        </button>

        <div className="text-center mt-3">
          Already registered?{' '}
          <Link to="/login" className="text-decoration-none fw-semibold text-primary">
            Login here
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
