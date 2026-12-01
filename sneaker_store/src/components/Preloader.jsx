import React from 'react'

function Preloader() {
  return (
    <div className='vh-100 d-flex flex-column justify-content-center align-items-center cream-bg'>
      <h1 className='fw-bold charcoal-text'>sneaker_store.</h1>
      <p className='olive-text'>Every Step. Every Style.</p>
      <div className='spinner-border olive-text mt-3' role='status'></div>
    </div>
  )
}

export default Preloader