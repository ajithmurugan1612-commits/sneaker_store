import React,{useState,useEffect} from 'react'
import {Link} from 'react-router-dom'
import {FaTrash,FaShoppingCart} from 'react-icons/fa'
import {toast} from 'react-toastify'
import {getAllCartApi,updateCartApi,deleteCartApi} from '../service/apiService'

function Cart() {
  const [cart,setCart]=useState([])

  useEffect(()=>{
    getCart()
  },[])

  const getCart=async()=>{
    try{
      const response=await getAllCartApi()
      if(response.status===200){
        setCart(response.data)
      }
    }catch(error){
      toast.error("Unable to fetch cart")
    }
  }

  const updateQuantity=async(item,quantity)=>{
    if(quantity<1)return
    try{
      const response=await updateCartApi(item.id,{...item,quantity})
      if(response.status===200){
        getCart()
      }
    }catch(error){
      toast.error("Unable to update quantity")
    }
  }

  const removeCart=async(id)=>{
    try{
      const response=await deleteCartApi(id)
      if(response.status===200){
        toast.success("Product removed from cart")
        getCart()
      }
    }catch(error){
      toast.error("Something went wrong")
    }
  }

  const totalPrice=cart.reduce((total,item)=>total+item.price*item.quantity,0)

  const totalQuantity=cart.reduce((total,item)=>total+item.quantity,0)

  return (
    <div className="container py-5" style={{minHeight:"70vh"}}>
      <h1 className="text-center fw-bold">Shopping Cart</h1>
      <p className="text-center muted-text">
        Your favourite sneakers, one step closer.
      </p>
      {cart.length>0?
        <div className="row g-4 mt-4">
          <div className="col-lg-8">
            <div className="table-responsive">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(item=>(
                    <tr key={item.id}>
                      <td>
                        <img src={item.image} alt={item.name}
                          width="80" height="80"
                          style={{objectFit:"cover"}}/>
                        <p className="fw-semibold mt-2 mb-0">{item.name}</p>
                        <small className="muted-text">{item.brand}</small>
                      </td>
                      <td>₹{item.price}</td>
                      <td>
                        <div className="d-flex align-items-center gap-2">
                          <button
                            onClick={()=>updateQuantity(item,item.quantity-1)}
                            disabled={item.quantity===1}
                            className="btn btn-sm outline-olive-btn rounded-0">
                            -
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={()=>updateQuantity(item,item.quantity+1)}
                            className="btn btn-sm outline-olive-btn rounded-0">
                            +
                          </button>
                        </div>
                      </td>
                      <td>₹{item.price*item.quantity}</td>
                      <td>
                        <button onClick={()=>removeCart(item.id)}
                          className="btn btn-outline-danger rounded-0"
                          aria-label="Remove product">
                          <FaTrash/>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link to="/products" className="olive-text">
              ← Continue Shopping
            </Link>
          </div>
          <div className="col-lg-4">
            <div className="sand-bg p-4">
              <h4 className="fw-bold mb-4">Order Summary</h4>
              <div className="d-flex justify-content-between">
                <p>Total Items</p>
                <p>{totalQuantity}</p>
              </div>
              <div className="d-flex justify-content-between">
                <p>Subtotal</p>
                <p>₹{totalPrice}</p>
              </div>
              <div className="d-flex justify-content-between">
                <p>Delivery</p>
                <p className="olive-text">Free</p>
              </div>
              <hr/>
              <div className="d-flex justify-content-between">
                <h5>Total Amount</h5>
                <h5 className="olive-text fw-bold">₹{totalPrice}</h5>
              </div>
            </div>
          </div>
        </div>:
        <div className="text-center py-5">
          <FaShoppingCart className="display-3 olive-text mb-3"/>
          <h4>Your cart is empty</h4>
          <p className="muted-text">
            Find your perfect pair and start shopping.
          </p>
          <Link to="/products" className="btn olive-btn rounded-0 px-4">
            Explore Collection
          </Link>
        </div>
      }
    </div>
  )
}

export default Cart