import React from 'react'
import {Link} from 'react-router-dom'

function Categories() {
  const categories=["Men","Women","Unisex","Running","Casual","High Tops"]

  return (
    <div className="container py-5">
      <h2 className="fw-bold text-center mb-4">Shop by Category</h2>
      <div className="row g-3">
        {categories.map(item=>(
          <div className="col-6 col-md-4 col-lg-2" key={item}>
            <Link to={`/products?category=${item.toLowerCase().replace(" ","")}`}>
              <div className="sand-bg text-center p-4 category-box">
                <h6 className="mb-0">{item}</h6>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Categories