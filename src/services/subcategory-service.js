import { apiClient } from "../lib/app-axios";
export const getSubBycategoryId=async(catId)=>{
     return (await apiClient.get(`subcategory/cat/${catId}`)).data
}

