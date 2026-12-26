import React, { useEffect, useState } from 'react'
import { getSubBycategoryId } from '../services/subcategory-service';
import { NavLink, useParams } from 'react-router';

const SubCategory = () => {
   const[subcategory,setSubCategory]=useState([]);
    const {catId}=useParams();
    const getSubByCatId=async()=>{
        try {
             const response =  await getSubBycategoryId(catId);
          
             setSubCategory(response.value);
             console.log(response.value)
           } catch (error) {
             console.error(error);
           }
        
    }
  
    useEffect(()=>{
      getSubByCatId();
    },[catId])
  return (
    <div>
       {subcategory &&subcategory.map(subb => (
   <NavLink  key={subb.id}
           
     to={`/products/${subb.id}`} 
    aria-current="page" className="rounded-md  px-2  text-sm font-medium text-black" >
      {/* <li>{subb.description}</li>
      <li>{subb.categoryId}</li> */}
    <li>{subb.subcategoryName}</li>
      
               </NavLink>
                
                   ))} 
    
    </div>
  )
 
}

export default SubCategory