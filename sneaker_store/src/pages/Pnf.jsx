import React from 'react'
import {Link} from 'react-router-dom'

function Pnf() {
  return (
    <div className="container text-center d-flex flex-column justify-content-center align-items-center py-5"
      style={{minHeight:"70vh"}}>
      <h1 className="display-1 fw-bold olive-text">404</h1>
      <h2 className="fw-bold">Page Not Found</h2>
      <p className="muted-text my-3">
        Looks like you took a wrong step.
      </p>
      <Link to="/" className="btn olive-btn rounded-0 px-4 py-3">
        Back to Home
      </Link>
    </div>
  )
}

export default Pnf