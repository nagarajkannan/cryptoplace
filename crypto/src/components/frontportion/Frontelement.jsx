import React from 'react';
import img from "../../assets/images/home.png";

const Frontelement = () => {
  return (
    <div className="container-fluid p-0">
      <div
        className="d-flex justify-content-center align-items-center bg-dark text-white"
        style={{
          backgroundImage: `url(${img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
          width: '100%',
        }}
      >
        <h1 className="text-center display-4">Welcome to Crypto World</h1>
      </div>
    </div>
  );
};

export default Frontelement;
