import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  return (
    <footer className="border-top bg-white py-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <h3 className="h5 fw-semibold mb-3">ONLINE SHOPPING</h3>
            <ul className="list-unstyled">
              {["Men", "Women", "Kids", "Home & Living", "Beauty", "Gift Cards"].map((item) => (
                <li key={item} className="mb-1">
                  <Link to="#" className="text-muted text-decoration-none hover-text-dark">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6 col-lg-3">
            <h3 className="h5 fw-semibold mb-3">CUSTOMER POLICIES</h3>
            <ul className="list-unstyled">
              {[
                "Contact Us",
                "FAQ",
                "T&C",
                "Terms Of Use",
                "Track Orders",
                "Shipping",
                "Cancellation",
                "Returns",
                "Privacy Policy",
              ].map((item) => (
                <li key={item} className="mb-1">
                  <Link to="#" className="text-muted text-decoration-none hover-text-dark">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-6 col-lg-3">
            <h3 className="h5 fw-semibold mb-3">EXPERIENCE APP ON MOBILE</h3>
            <div className="d-flex gap-2 mb-4">
              <Link to="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="App Store"
                  className="img-fluid h-40px"
                />
              </Link>
              <Link to="#">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Play Store"
                  className="img-fluid h-40px"
                />
              </Link>
            </div>
            <h3 className="h5 fw-semibold mb-3">KEEP IN TOUCH</h3>
            <div className="d-flex gap-3">
              {["facebook", "instagram", "twitter"].map((social) => (
                <Link key={social} to="#" className="text-muted hover-text-dark">
                  <i className={`bi bi-${social}`} style={{ fontSize: "1.25rem" }}></i>
                </Link>
              ))}
            </div>
          </div>
          <div className="col-md-6 col-lg-3">
            <h3 className="h5 fw-semibold mb-3">PAYMENT METHODS</h3>
            <div className="row g-2">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((payment) => (
                <div key={payment} className="col-3">
                  <div className="border bg-white p-2 rounded">
                    <img
                      src={`https://source.unsplash.com/random/50x30/?payment-${payment}`}
                      alt={`Payment ${payment}`}
                      className="img-fluid w-100 h-24px object-fit-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <h3 className="h5 fw-semibold mb-2">100% SECURE PAYMENT</h3>
              <p className="text-xs text-muted">All major credit and debit cards accepted</p>
            </div>
          </div>
        </div>
        <div className="mt-5 pt-4 border-top text-center">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} FashionHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
