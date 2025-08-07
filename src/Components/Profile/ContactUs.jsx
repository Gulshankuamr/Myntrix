import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Contact.css";

const ContactUs = () => {
  return (
    <div className="contact-container d-flex align-items-center justify-content-center">
      <div className="contact-card p-4">
        <h2 className="text-center mb-4">Contact Us - Myntra</h2>
        
        <div className="row">
          {/* Customer Support Section */}
          <div className="col-md-6">
            <h4>💬 Customer Support</h4>
            <p>If you have any queries, feel free to contact us:</p>
            <ul className="list-unstyled">
              <li><strong>Email:</strong> support@myntra.com</li>
              <li><strong>Phone:</strong> 080-61561999</li>
              <li><strong>Address:</strong> Myntra Designs Pvt. Ltd., Lucknow, India</li>
            </ul>
          </div>

          {/* Contact Form Section */}
          <div className="col-md-6">
            <h4>📩 Send Us a Message</h4>
            <form>
              <div className="mb-3">
                <label className="form-label">Your Name</label>
                <input type="text" className="form-control input-style" placeholder="Enter your name" />
              </div>
              <div className="mb-3">
                <label className="form-label">Your Email</label>
                <input type="email" className="form-control input-style" placeholder="Enter your email" />
              </div>
              <div className="mb-3">
                <label className="form-label">Message</label>
                <textarea className="form-control input-style" rows="4" placeholder="Write your message..."></textarea>
              </div>
              <button type="submit" className="btn btn-glass">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
