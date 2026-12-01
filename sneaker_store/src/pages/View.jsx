import React,{useState,useEffect} from 'react'
import {useParams,Link} from 'react-router-dom'
import {FaRegHeart,FaShoppingCart,FaStar} from 'react-icons/fa'
import {viewProductApi,saveWishlistApi,getAllWishlistApi,addCartApi,getAllCartApi,updateCartApi} from '../service/apiService'
import {toast} from 'react-toastify'

function View() {
  const {id}=useParams()
  const [product,setProduct]=useState({})

  useEffect(()=>{
    getProduct()
  },[id])

  const getProduct=async()=>{
    try{
      const response=await viewProductApi(id)
      if(response.status===200){
        setProduct(response.data)
      }
    }catch(error){
      console.log(error);
    }
  }

  const addToWishlist=async()=>{
    try{
      const response=await getAllWishlistApi()
      const existingProduct=response.data.find(item=>item.id===product.id)
      if(existingProduct){
        toast.warning("Product already in wishlist")
      }else{
        const result=await saveWishlistApi(product)
        if(result.status===201){
          toast.success("Product added to wishlist")
        }
      }
    }catch(error){
      toast.error("Something went wrong")
    }
  }

  const addToCart=async()=>{
    try{
      const response=await getAllCartApi()
      const existingProduct=response.data.find(item=>item.id===product.id)
      if(existingProduct){
        const result=await updateCartApi(existingProduct.id,{
          ...existingProduct,
          quantity:existingProduct.quantity+1
        })
        if(result.status===200){
          toast.success("Cart quantity updated")
        }
      }else{
        const result=await addCartApi({...product,quantity:1})
        if(result.status===201){
          toast.success("Product added to cart")
        }
      }
    }catch(error){
      toast.error("Something went wrong")
    }
  }

  return (
    <div className="container py-5">
      <Link to="/products" className="olive-text">
        ← Back to Shop
      </Link>
      {product.id?
        <div className="row align-items-center g-5 my-3">
          <div className="col-lg-6">
            <img src={product.image} alt={product.name}
              className="img-fluid w-100 view-img"/>
          </div>
          <div className="col-lg-6">
            <p className="olive-text fw-semibold text-uppercase">
              {product.brand}
            </p>
            <h1 className="display-4 fw-bold">{product.name}</h1>
            <p className="muted-text text-capitalize">
              {product.category}
            </p>
            <p>
              <FaStar className="text-warning me-2"/>
              {product.rating}/5
            </p>
            <h2 className="olive-text fw-bold">₹{product.price}</h2>
            <p className="muted-text my-4">
              {product.description}
            </p>
            <div className="d-flex flex-wrap gap-3">
              <button onClick={addToCart}
                className="btn olive-btn rounded-0 px-4 py-3">
                <FaShoppingCart className="me-2"/>
                Add to Cart
              </button>
              <button onClick={addToWishlist}
                className="btn outline-olive-btn rounded-0 px-4 py-3">
                <FaRegHeart className="me-2"/>
                Add to Wishlist
              </button>
            </div>
          </div>
        </div>:
        <h5 className="text-center muted-text py-5">
          Product details unavailable
        </h5>
      }
    </div>
  )
}

export default View