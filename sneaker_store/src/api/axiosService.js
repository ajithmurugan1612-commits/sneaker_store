import axiosInstance from "./axiosInstance";

const axioService=async(httpMethod,url,reqBody)=>{
    const response=await axiosInstance({
        method:httpMethod,
        url,
        data:reqBody
    })
    return response
}

export default axioService