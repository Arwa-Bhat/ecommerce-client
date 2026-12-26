import { apiClient } from "../lib/app-axios"


export const GetAddressByUserId=async()=>{
    //  console.log('pdddd',userid)
     return (await apiClient.get("address")).data
}