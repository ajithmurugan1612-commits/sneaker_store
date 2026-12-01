import React from 'react'
import {Link} from 'react-router-dom'
import {FaInstagram,FaFacebook,FaTwitter} from 'react-icons/fa'

function Footer() {
  return (
    <footer className="charcoal-bg text-white pt-5 pb-3">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-5">
            <h3 className="fw-bold">SneakerStore</h3>
            <p className="text-white-50">
              Every Step. Every Style.
            </p>
            <p className="text-white-50">
              Discover sneakers that combine comfort and everyday style.
            </p>
          </div>
          <div className="col-lg-3">
            <h5>Quick Links</h5>
            <div className="d-flex flex-column gap-2 mt-3">
              <Link to="/" className="text-white-50">Home</Link>
              <Link to="/products" className="text-white-50">Shop</Link>
              <Link to="/about" className="text-white-50">About</Link>
              <Link to="/wishlist" className="text-white-50">Wishlist</Link>
              <Link to="/cart" className="text-white-50">Cart</Link>
            </div>
          </div>
          <div className="col-lg-4">
            <h5>Connect With Us</h5>
            <p className="text-white-50 mt-3">hello@sneakerstore.com</p>
            <div className="d-flex gap-3 fs-4">
              <FaInstagram/>
              <FaFacebook/>
              <FaTwitter/>
            </div>
          </div>
        </div>
        <hr/>
        <p className="text-center text-white-50 mb-0">
          © 2026 SneakerStore All Rights Reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer