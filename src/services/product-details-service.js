import { apiClient } from "../lib/app-axios";
export const getProductDetailsByProductId=async(pDId)=>{
     console.log('pdddd',pDId)
     return (await apiClient.get(`productdetails/${pDId}`)).data
}