import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router'
import { getProductsBycategoryId } from '../services/product-service';
import { BASE_URL } from '../constants/app-urls';
import { NavLink } from "react-router";
import Button from '../ui-components/Button';



const Products = () => {
  // const handlecart=(id)=>{
  //   // alert("cart");
  //   console.log("added",id)//we need to store this id
  // }
    const {subcatId}=useParams();
  const[products,setProducts]=useState([]);

  const getProductsByCatId=async()=>{
      try {
           const response =  await getProductsBycategoryId(subcatId);
          //  console.log(response.data.data)
           setProducts(response.value);
           console.log("daaaata",response.value)
         } catch (error) {
           console.error(error);
         }
      
  }

  useEffect(()=>{
     if (subcatId) {
      getProductsByCatId();
    }

  },[subcatId])

  return (


                 <div className="container mx-auto px-4 py-8 bg-gray-100">
      <h3 className="text-3xl text-black font-bold mb-8">Related Products</h3>
               
                
           
                 {/* Products */}
        { products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
              
                <NavLink
                  to={`/products/details/${product.productDetailId}`}
                  className="block"
                >
                
                  <div className="relative bg-gray-50 cursor-pointer">
                    <img
                      src={`${BASE_URL}${product.filePath}`}
                      alt={product.brand}
                      className="w-full h-full object-contain"
                    />

                 
                  </div>

              
                  <div className="p-3  cursor-pointer">
                    <h2 className="font-semibold text-gray-800 truncate">
                      {product.brand}
                    </h2>

                    <h3 className="text-sm text-gray-600 truncate">
                      {product.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-1 line-clamp-2 min-h-[32px]">
                      {product.description}
                    </p>

                    {/* Price */}
                    <div className="mt-3 flex items-center gap-2 flex-wrap">
                      <span className="text-lg font-bold text-gray-900">
                        ₹
                        
                        {(
                          product.sellPrice -
                          (product.sellPrice * product.discount) / 100
                        ).toFixed(0)}
                      </span>

                      {product.discount > 0 && (
                        <>
                          <span className="text-xs text-gray-400 line-through">
                            ₹{product.sellPrice}
                          </span>

                          <span className="text-xs text-green-600 font-semibold">
                            {product.discount}% OFF
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </NavLink>

                {/* Add To Cart */}
                   <div className="px-3 pb-3">
                 {/* <button onClick={()=>handlecart(product?.id)}>add to cart</button> */}
                 <Button product={product.productDetailId} />
                </div>
              </div>
            ))}
          </div>
        )}
                   
                         
               
              </div>
       
  
  )
}



export default Products


   /* SELECT  C.UserId,P.Id AS ProductId,PD.Id AS ProductDetailId, PD.PurchasePrice,PD.SellPrice,  PD.Discount,  (PD.SellPrice - (PD.SellPrice * PD.Discount / 100.0)) * C.Quantity AS FinalPrice,
    P.Title, P.Brand,P.Description ,C.Quantity,  P.Units,   P.SubCategoryId, PD.Size, PD.FilePath   FROM Carts C
   INNER JOIN Products P  ON C.Id = P.Id
   INNER JOIN ProductDetails PD
   ON C.ProductDetailId = PD.Id
     WHERE C.UserId ={userId}*/