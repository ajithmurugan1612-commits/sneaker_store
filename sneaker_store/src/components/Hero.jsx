import React from 'react'
import {Link} from 'react-router-dom'

function Hero() {
  return (
    <section className="sand-bg">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-6 py-4">
            <p className="olive-text fw-semibold">
              EVERY STEP. EVERY STYLE.
            </p>
            <h1 className="display-2 fw-bold">
              Life moves.<br/>
              Move in style.
            </h1>
            <p className="muted-text my-4">
              Discover sneakers that bring together comfort,
              confidence and everyday style.
            </p>
            <Link to="/products" className="btn olive-btn rounded-0 px-4 py-3">
              Explore Collection
            </Link>
          </div>
          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1549298916-b41d501d3772"
              alt="Sneakers"
              className="img-fluid w-100 hero-img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero