import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {getAllProductApi} from '../service/apiService'

function TrendingProducts() {
  const [products,setProducts]=useState([])

  useEffect(()=>{
    getProducts()
  },[])

  const getProducts=async()=>{
    try{
      const response=await getAllProductApi()
      if(response.status===200){
        setProducts(response.data.slice(0,4))
      }
    }catch(error){
      console.log(error);
    }
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Trending Sneakers</h2>
        <Link to="/products" className="olive-text">View All →</Link>
      </div>
      <div className="row g-4">
        {products.map(item=>(
          <div className="col-6 col-lg-3" key={item.id}>
            <div className="card border-0 rounded-0 h-100">
              <Link to={`/product/${item.id}`}>
                <img src={item.image} alt={item.name} className="card-img-top rounded-0 product-img"/>
              </Link>
              <div className="card-body">
                <small className="muted-text">{item.brand}</small>
                <h5 className="fw-bold mt-2">{item.name}</h5>
                <p className="olive-text fw-semibold">₹{item.price}</p>
                <Link to={`/product/${item.id}`} className="btn outline-olive-btn rounded-0 w-100">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrendingProducts