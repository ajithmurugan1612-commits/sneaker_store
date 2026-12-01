import React from 'react'
import {Link} from 'react-router-dom'
import {FaTruck,FaShieldAlt,FaRegHeart} from 'react-icons/fa'

function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center g-5">
        <div className="col-lg-6">
          <img
            src="https://images.unsplash.com/photo-1549298916-b41d501d3772"
            alt="Sneaker collection"
            className="img-fluid w-100 hero-img"/>
        </div>
        <div className="col-lg-6">
          <p className="olive-text fw-semibold">OUR STORY</p>
          <h1 className="display-4 fw-bold">
            More than just sneakers.
          </h1>
          <p className="muted-text my-4">
            At sneaker_store, we believe that every step matters.
            Our collection brings together comfort, quality and
            timeless style for every occasion.
          </p>
          <p className="muted-text">
            From everyday essentials to iconic sneakers,
            find the perfect pair that reflects your personality.
          </p>
          <Link to="/products"
            className="btn olive-btn rounded-0 px-4 py-3 mt-3">
            Explore Collection
          </Link>
        </div>
      </div>
      <div className="text-center mt-5 pt-4">
        <h2 className="fw-bold mb-4">Why Choose Us?</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="sand-bg p-4 h-100">
              <FaTruck className="fs-1 olive-text mb-3"/>
              <h5>Free Delivery</h5>
              <p className="muted-text mb-0">
                Enjoy free delivery on your orders.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="sand-bg p-4 h-100">
              <FaShieldAlt className="fs-1 olive-text mb-3"/>
              <h5>Quality Products</h5>
              <p className="muted-text mb-0">
                Sneakers designed for comfort and style.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="sand-bg p-4 h-100">
              <FaRegHeart className="fs-1 olive-text mb-3"/>
              <h5>Customer First</h5>
              <p className="muted-text mb-0">
                Your satisfaction is our priority.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About