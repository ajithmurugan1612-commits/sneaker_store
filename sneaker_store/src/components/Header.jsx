import React,{useState,useEffect} from 'react'
import {Link,useLocation} from 'react-router-dom'
import {FaRegHeart,FaShoppingCart} from 'react-icons/fa'
import {getAllWishlistApi,getAllCartApi} from '../service/apiService'

function Header() {
  const [wishlistCount,setWishlistCount]=useState(0)
  const [cartCount,setCartCount]=useState(0)

  const location=useLocation()

  useEffect(()=>{
    getWishlistCount()
    getCartCount()
  },[location])

  const getWishlistCount=async()=>{
    try{
      const response=await getAllWishlistApi()
      if(response.status===200){
        setWishlistCount(response.data.length)
      }
    }catch(error){
      console.log(error);
    }
  }

  const getCartCount=async()=>{
    try{
      const response=await getAllCartApi()
      if(response.status===200){
        setCartCount(response.data.reduce((total,item)=>total+item.quantity,0))
      }
    }catch(error){
      console.log(error);
    }
  }

  return (
    <nav className="navbar navbar-expand-lg cream-bg border-bottom py-3">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-3" to="/">
          SneakerStore
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto gap-lg-4">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/products">Shop</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/about">About</Link>
            </li>
          </ul>
          <div className="d-flex gap-4 align-items-center">
            <Link to="/wishlist" className="position-relative">
              <FaRegHeart className="fs-5"/>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill olive-bg">
                {wishlistCount}
              </span>
            </Link>
            <Link to="/cart" className="position-relative">
              <FaShoppingCart className="fs-5"/>
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill olive-bg">
                {cartCount}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header