import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.css';
import { CgProfile } from "react-icons/cg";
import { FaRegHeart } from "react-icons/fa";
import { RiHandbagLine } from "react-icons/ri";

function Navbar() {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <div className="container-fluid">
      <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm  px-4 fixed-top " style={{ height: '60px' }}>
        <NavLink className="navbar-brand nav-link" to="/">
          <img
            src="https://imgeng.jagran.com/images/2021/jan/Myntra-805x530-1-700x4611611985286383.jpg"
            alt="Myntra"
            className="img-fluid"
            style={{ maxWidth: '40px' }}
          />
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse mx-2" id="navbarNav">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item">
              <NavLink className="nav-link mx-2 font-weight-bold" to="/men">
                MEN
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link mx-2 font-weight-bold" to="/women">
                WOMEN
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link mx-2 font-weight-bold" to="/kids">
                KIDS
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link mx-2 font-weight-bold" to="/home">
                HOME & LIVING
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link mx-2 font-weight-bold" to="/offers">
                OFFERS
              </NavLink>
            </li>
          </ul>

          <div className="form-group has-search ml-auto h-5" style={{ marginLeft: "120px" }}>
            <span className="fa fa-search form-control-feedback" />
            <input
              type="text"
              className="form-control pl-5"
              placeholder="Search for Products, Brands, and More"
            />
          </div>

          <div className="d-flex" style={{ marginLeft: "80px" }}>
            
            {/* Profile Dropdown */}
            <div 
              className="position-relative"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <div className="text-center mx-3 text-decoration-none text-dark" style={{ cursor: "pointer" }}>
                <CgProfile size={24} />
                <h6 className="font-weight-bold">Profile</h6>
              </div>
              {showDropdown && (
                <div className="dropdown-menu show position-absolute" style={{ top: '100%', left: '50%', transform: 'translateX(-50%)', width: '250px' }}>
                  <div className="p-3">
                    <h6 className="font-weight-bold">Welcome</h6>
                    <p className="text-muted small">To access account and manage orders</p>
                    <NavLink to="/login" className="btn btn-danger btn-block text-white font-weight-bold">LOGIN / SIGNUP</NavLink>
                  </div>
                  <div className="dropdown-divider"></div>
                  <NavLink className="dropdown-item" to="/orders">Orders</NavLink>
                  <NavLink className="dropdown-item" to="/wishlist">Wishlist</NavLink>
                  <NavLink className="dropdown-item" to="/gift-cards">Gift Cards</NavLink>
                  <NavLink className="dropdown-item" to="/contactus">Contact Us</NavLink>
                  <NavLink className="dropdown-item" to="/myntra-insider">Myntra Insider <span className="badge bg-danger text-white">New</span></NavLink>
                  <div className="dropdown-divider"></div>
                  <NavLink className="dropdown-item" to="/manage-gift-cards">Manage Gift Cards</NavLink>
                  <NavLink className="dropdown-item" to="/coupons">Coupons</NavLink>
                  <NavLink className="dropdown-item" to="/saved-cards">Saved Cards</NavLink>
                  <NavLink className="dropdown-item" to="/saved-upi">Saved UPI</NavLink>
                  <NavLink className="dropdown-item" to="/wallets">Wallets/BNPL</NavLink>
                  <NavLink className="dropdown-item" to="/addresses">Addresses</NavLink>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <NavLink to="/wishlist" className="text-center mx-3 text-decoration-none text-dark">
              <FaRegHeart size={24} />
              <h6 className="font-weight-bold">Wishlist</h6>
            </NavLink>

            {/* Bag */}
            <NavLink to="/bag" className="text-center mx-3 text-decoration-none text-dark">
              <RiHandbagLine size={24} />
              <h6 className="font-weight-bold">Bag</h6>
            </NavLink>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
