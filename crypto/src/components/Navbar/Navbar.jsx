import React, { useContext } from "react";
import { CoinContext } from "../../context/Coincontext";
import logo from "../../assets/logo.png";
import "./Navbar.css";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const { setCurrency } = useContext(CoinContext);
  const navigate = useNavigate();
  const location = useLocation();

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd":
        setCurrency({ name: "usd", Symbol: "$" });
        break;
      case "eur":
        setCurrency({ name: "eur", Symbol: "€" });
        break;
      case "inr":
        setCurrency({ name: "inr", Symbol: "₹" });
        break;
      default:
        setCurrency({ name: "usd", Symbol: "$" });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    alert("Signed out successfully!");
    navigate("/");
  };

  const gotosignin = () => {
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
      <div className="container">
   
        <Link to="/home" className="navbar-brand d-flex align-items-center">
          <img
            src={logo}
            alt="logo"
            style={{ height: "50px", objectFit: "contain" }}
          />
        </Link>

 
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

       
        <div className="collapse navbar-collapse" id="navbarContent">
          {/* Navigation Links */}
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-4">
            <li className="nav-item"  >
              <Link to="/home" className="nav-link active">Home</Link>
            </li>
            <li className="nav-item">
              <Link to="/features" className="nav-link active">Features</Link>
            </li>
            <li className="nav-item">
              <Link to="/pricing" className="nav-link active">Pricing</Link>
            </li>
            <li className="nav-item">
              <Link to="/blog" className="nav-link active">Blog</Link>
            </li>

          
            <li className="nav-item d-flex flex-column flex-lg-row align-items-lg-center gap-4 ms-lg-3 mt-3 mt-lg-0 hover-li text-warning">
              <select
                className="form-select form-select-sm bg-secondary text-white border-0"
                style={{ width: "90px" }}
                onChange={currencyHandler}
              >
                <option value="usd">USD</option>
                <option value="eur">EUR</option>
                <option value="inr">INR</option>
              </select>

              {localStorage.getItem("isLoggedIn") ? (
                <button
                  onClick={handleLogout}
                  className="btn btn-danger  "
                >
                  Sign Out
                </button>
              ) : (
                location.pathname !== "/login" && (
                  <button
                    className="btn btn-outline-warning "
                    onClick={gotosignin}
                  >
                    Sign In
                  </button>
                )
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
