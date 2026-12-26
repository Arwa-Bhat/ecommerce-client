import { apiClient } from "../lib/app-axios"
export const getProductsBycategoryId=async(subcatId)=>{
     return (await apiClient.get(`products/cat/${subcatId}`)).data
}

