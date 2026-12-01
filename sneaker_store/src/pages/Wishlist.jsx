import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {FaTrash,FaRegHeart} from 'react-icons/fa'
import {toast} from 'react-toastify'
import {getAllWishlistApi,deleteWishlistApi,getAllCartApi,addCartApi,updateCartApi} from '../service/apiService'

function Wishlist() {
  const [wishlist,setWishlist]=useState([])

  useEffect(()=>{
    getWishlist()
  },[])

  const getWishlist=async()=>{
    try{
      const response=await getAllWishlistApi()
      if(response.status===200){
        setWishlist(response.data)
      }
    }catch(error){
      toast.error("Unable to fetch wishlist")
    }
  }

  const removeWishlist=async(id)=>{
    try{
      const response=await deleteWishlistApi(id)
      if(response.status===200){
        toast.success("Product removed from wishlist")
        getWishlist()
      }
    }catch(error){
      toast.error("Something went wrong")
    }
  }

  const moveToCart=async(product)=>{
    try{
      const response=await getAllCartApi()
      const existingProduct=response.data.find(item=>item.id===product.id)

      if(existingProduct){
        await updateCartApi(existingProduct.id,{
          ...existingProduct,
          quantity:existingProduct.quantity+1
        })
      }else{
        await addCartApi({...product,quantity:1})
      }

      try{
        await deleteWishlistApi(product.id)
        toast.success("Product moved to cart")
        getWishlist()
      }catch(error){
        toast.warning("Cart updated but wishlist removal failed")
      }
    }catch(error){
      toast.error("Unable to move product to cart")
    }
  }

  return (
    <div className="container py-5" style={{minHeight:"70vh"}}>
      <h1 className="text-center fw-bold">My Wishlist</h1>
      <p className="text-center muted-text">
        Save your favourite sneakers.
      </p>
      {wishlist.length>0?
        <div className="row g-4 mt-3">
          {wishlist.map(item=>(
            <div className="col-6 col-md-4 col-lg-3" key={item.id}>
              <div className="card border-0 rounded-0 h-100">
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name}
                    className="card-img-top rounded-0 product-img"/>
                </Link>
                <div className="card-body">
                  <small className="muted-text">{item.brand}</small>
                  <h5 className="fw-bold mt-2">{item.name}</h5>
                  <p className="olive-text fw-semibold">₹{item.price}</p>
                  <div className="d-flex gap-2">
                    <button onClick={()=>moveToCart(item)}
                      className="btn olive-btn rounded-0 flex-grow-1">
                      Move to Cart
                    </button>
                    <button onClick={()=>removeWishlist(item.id)}
                      className="btn btn-outline-danger rounded-0"
                      aria-label="Remove from wishlist">
                      <FaTrash/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>:
        <div className="text-center py-5">
          <FaRegHeart className="display-3 olive-text mb-3"/>
          <h4>Your wishlist is empty</h4>
          <p className="muted-text">
            Explore and save your favourite sneakers.
          </p>
          <Link to="/products" className="btn olive-btn rounded-0 px-4">
            Explore Collection
          </Link>
        </div>
      }
    </div>
  )
}

export default Wishlist