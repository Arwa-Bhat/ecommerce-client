import { apiClient } from "../lib/app-axios"

export const AddToCart=async(model)=>{
      const data= JSON.stringify(model);
       return await apiClient.post("cart",model).data;
}
export const GetCartWithItems = async () => {
  return (await apiClient.get("cart")).data;
};