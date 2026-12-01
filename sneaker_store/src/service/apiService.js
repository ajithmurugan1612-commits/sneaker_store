import axioService from "../api/axiosService";

//view all products
export const getAllProductApi=async()=>{
    return await axioService("GET","/products",{})
}
//view single product
export const viewProductApi=async(productid)=>{
    return await axioService("GET",`/products/${productid}`,{})
}
//add to wishlist
export const saveWishlistApi=async(productdetails)=>{
    return await axioService("POST","/wishlist",productdetails)
}
//view wishlist
export const getAllWishlistApi=async()=>{
    return await axioService("GET","/wishlist",{})
}
//delete wishlist product
export const deleteWishlistApi=async(wishlistid)=>{
    return await axioService("DELETE",`/wishlist/${wishlistid}`,{})
}
//add to cart
export const addCartApi=async(productdetails)=>{
    return await axioService("POST","/cart",productdetails)
}
//view cart
export const getAllCartApi=async()=>{
    return await axioService("GET","/cart",{})
}
//update cart product
export const updateCartApi=async(cartid,productdetails)=>{
    return await axioService("PUT",`/cart/${cartid}`,productdetails)
}
//delete cart product
export const deleteCartApi=async(cartid)=>{
    return await axioService("DELETE",`/cart/${cartid}`,{})
}