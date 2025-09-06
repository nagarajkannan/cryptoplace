import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';
import {Link} from 'react-router-dom'
import img from '../../src/assets/images/home.png'

function Register() {
    const [formData,setFormData]=useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',

    })
      const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };
    const handleChange=(e)=>{
     e.preventDefault();
    const { name, email, password, confirmPassword, phone } = formData;

    if (!name || !email || !password || !confirmPassword || !phone) {
      alert("Every field is required!");
    } else if (password !== confirmPassword) {
      alert("Password does not match confirm password!");
    } else {
      // Save data to localStorage
      localStorage.setItem("userData", JSON.stringify(formData));
      alert("Registration successful! Data saved to local storage.");

       setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        phone: '',
      });
    } 
    }
  return (
    <div style={{ backgroundImage: `url(${img})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            height: '100vh',
            width: '100vw',
            position: 'relative',}}>
       <div className="container-fluid d-flex justify-content-center align-items-center  min-vh-100 ">
      <div style={{opacity:0.8,maxWidth:"500px"}} className="card p-4 shadow w-100 bg-secondary" >
        <h3 className="text-center mb-4">Register</h3>
        <form onSubmit={handleChange}>
          <div className="mb-3">
            <label htmlFor="name" className="form-label fs-3">Enter Your Name:</label>
            <input type="text" className="form-control" id="name" value={formData.name} onChange={handleInputChange}placeholder="Name" />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fs-3">Enter Your Email:</label>
            <input type="email" className="form-control" id="email"value={formData.email}onChange={handleInputChange} placeholder="Email" />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fs-3">Password:</label>
            <input type="password" className="form-control" id="password" value={formData.password}onChange={handleInputChange} placeholder="Password" />
          </div>

          <div className="mb-3">
            <label htmlFor="confirmPassword" className="form-label fs-3">Confirm Password:</label>
            <input type="password" className="form-control" id="confirmPassword" value={formData.confirmPassword}onChange={handleInputChange} placeholder="Confirm Password" />
          </div>

          <div className="mb-3">
            <label htmlFor="phone" className="form-label fs-3">Phone Number:</label>
            <input type="text" className="form-control" id="phone" value={formData.phone} onChange={handleInputChange} placeholder="Phone Number" />
          </div>

          <button type="submit" className="btn btn-primary w-100 fs-5">Register</button>

          <p className='mt-5 d-flex justify-content-center fs-3'>
            or already have an account</p>
          <p className='btn d-flex justify-content-center fs-4' ><Link to="/"   style={{color:'blue',textDecoration:"none"}}>  Login</Link>  </p>  
      
        </form>
      </div>
    </div>
    </div>
   
  );
}

export default Register;
