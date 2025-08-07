import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from './Footer';
// import './App.css'; // We'll add some custom CSS here

function Bag() {
  return (
    <div className="App">
      {/* Header Section */}
      <header className="d-flex justify-content-between align-items-center p-3">
        <div className="logo">
          <img
            src="https://www.myntra.com/favicon.ico"
            alt="Myntra Logo"
            style={{ width: '40px' }}
          />
        </div>
        <div className="checkout-steps">
          <span className="text-muted">BAG</span>
          <span className="text-muted mx-3">--------</span>
          <span className="text-muted">ADDRESS</span>
          <span className="text-muted mx-3">--------</span>
          <span className="text-muted">PAYMENT</span>
        </div>
        <div className="secure">
          <span className="text-success">
            <i className="bi bi-shield-lock-fill"></i> 100% SECURE
          </span>
        </div>
      </header>

      {/* Main Content */}
      <div className="container text-center my-5">
        <div className="empty-cart">
          <img
            src="https://constant.myntassets.com/checkout/assets/img/empty-bag.webp"
            alt="Empty Cart"
            className="img-fluid mb-3"
            style={{ maxWidth: '150px' }}
          />
          <h5>Hey, it feels so light!</h5>
          <p className="text-muted">There is nothing in your bag. Let's add some items.</p>
          <button className="btn btn-outline-danger">ADD ITEMS FROM WISHLIST</button>
        </div>
      </div>

      {/* Footer Section */}
      <footer className="d-flex justify-content-between align-items-center p-3 border-top">
        <div className="payment-methods">
          <img
            src="https://img.icons8.com/color/48/000000/visa.png"
            alt="Visa"
            style={{ width: '30px', marginRight: '5px' }}
          />
          <img
            src="https://img.icons8.com/color/48/000000/mastercard.png"
            alt="Mastercard"
            style={{ width: '30px', marginRight: '5px' }}
          />
          <img
            src="https://img.icons8.com/color/48/000000/amex.png"
            alt="Amex"
            style={{ width: '30px', marginRight: '5px' }}
          />
          <img
            src="https://img.icons8.com/color/48/000000/paypal.png"
            alt="Paypal"
            style={{ width: '30px', marginRight: '5px' }}
          />
          <span className="text-muted">and more...</span>
        </div>
        <div className="help">
          <a href="#" className="text-muted">Need Help? Contact Us</a>
        </div>
      </footer>

      {/* Chat Icon */}
      <div className="chat-icon">
        <button className="btn btn-primary rounded-circle">
          <i className="bi bi-chat-dots"></i>
        </button>
      </div>
         <Footer/>
    </div>
  );
}

export default Bag;