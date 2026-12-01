import React,{useState,useEffect} from 'react'
import {Link,useSearchParams} from 'react-router-dom'
import {getAllProductApi} from '../service/apiService'

function Products() {
  const [allProducts,setAllProducts]=useState([])
  const [searchKey,setSearchKey]=useState("")
  const [searchParams,setSearchParams]=useSearchParams()
  const [currentPage,setCurrentPage]=useState(1)

  const productPerPage=8
  const category=searchParams.get("category")||"all"

  useEffect(()=>{
    getProducts()
  },[])

  useEffect(()=>{
    setCurrentPage(1)
  },[searchKey,category])

  const getProducts=async()=>{
    try{
      const response=await getAllProductApi()
      if(response.status===200){
        setAllProducts(response.data)
      }
    }catch(error){
      console.log(error);
    }
  }

  const filteredProducts=allProducts.filter(item=>
    (category==="all"||item.category===category)&&
    (item.name.toLowerCase().includes(searchKey.toLowerCase())||
    item.brand.toLowerCase().includes(searchKey.toLowerCase()))
  )

  const totalPages=Math.ceil(filteredProducts.length/productPerPage)
  const currentPageLastIndex=currentPage*productPerPage
  const currentPageFirstIndex=currentPageLastIndex-productPerPage

  const visibleProductArray=filteredProducts.slice(
    currentPageFirstIndex,currentPageLastIndex
  )

  const navigateNextPage=()=>{
    if(currentPage<totalPages){
      setCurrentPage(currentPage+1)
    }
  }

  const navigatePrePage=()=>{
    if(currentPage>1){
      setCurrentPage(currentPage-1)
    }
  }

  return (
    <div className="container py-5">
      <h1 className="fw-bold text-center">Explore Sneakers</h1>
      <p className="text-center muted-text">Find your perfect pair.</p>
      <div className="row my-4 g-3">
        <div className="col-md-8">
          <input type="text"
            placeholder="Search sneakers or brands..."
            className="form-control rounded-0"
            value={searchKey}
            onChange={e=>setSearchKey(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select className="form-select rounded-0"
            value={category}
            onChange={e=>setSearchParams({category:e.target.value})}>
            <option value="all">All Categories</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="unisex">Unisex</option>
            <option value="running">Running</option>
            <option value="casual">Casual</option>
            <option value="hightops">High Tops</option>
          </select>
        </div>
      </div>
      <p className="muted-text">
        {filteredProducts.length} Products Found
      </p>
      <div className="row g-4">
        {filteredProducts.length>0?
          visibleProductArray.map(item=>(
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
                  <Link to={`/product/${item.id}`}
                    className="btn outline-olive-btn rounded-0 w-100">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          )):
          <h5 className="text-center muted-text py-5">
            No Products Found
          </h5>
        }
      </div>
      {totalPages>1&&
        <div className="d-flex justify-content-center align-items-center gap-3 mt-5">
          <button className="btn outline-olive-btn rounded-0"
            onClick={navigatePrePage}
            disabled={currentPage===1}>
            Previous
          </button>
          <span>{currentPage} / {totalPages}</span>
          <button className="btn olive-btn rounded-0"
            onClick={navigateNextPage}
            disabled={currentPage===totalPages}>
            Next
          </button>
        </div>
      }
    </div>
  )
}

export default Products