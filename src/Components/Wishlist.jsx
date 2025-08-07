import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js"; // Bootstrap JavaScript
import Footer from "./Footer";

const Wishlist = () => {
  const [mobileNumber, setMobileNumber] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Mobile Number: ${mobileNumber}`);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{
        background: "linear-gradient(135deg,rgba(255, 127, 95, 0.54),rgba(254, 180, 123, 0.62))",
      }}
    >
      <div
        className="p-4 rounded shadow-lg"
        style={{
          backgroundColor: "#ffffff",
          maxWidth: "400px",
          width: "100%",
          border: "1px solid #ff3f6c",
        }}
      >
        <h3
          className="text-center mb-3"
          style={{ color: "#ff3f6c", fontWeight: "bold" }}
        >
          Login or Signup
        </h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label" style={{ fontWeight: "500", color: "#333" }}>
              Mobile Number
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your mobile number"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              required
              style={{
                borderRadius: "25px",
                border: "1px solidrgba(255, 63, 108, 0.55)",
                padding: "0.75rem 1.25rem",
              }}
            />
          </div>

          <div className="d-flex justify-content-center">
            <button
              type="submit"
              className="btn w-100 mt-3"
              style={{
                backgroundColor: "#ff3f6c",
                border: "none",
                borderRadius: "25px",
                padding: "0.75rem",
                fontWeight: "bold",
                color: "#fff",
              }}
            >
              Continue
            </button>
          </div>
        </form>
        <div className="mt-3 text-center">
          <small style={{ color: "#555" }}>
            By continuing, I agree to the{" "}
            <a href="#" style={{ textDecoration: "none", color: "#ff3f6c" }}>
              Terms of Use & Privacy Policy
            </a>
          </small>
        </div>
      </div>
      
    </div>
   
  );
};

export default Wishlist;
