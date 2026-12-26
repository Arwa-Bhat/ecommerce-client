import React, { useContext, useState } from 'react'
import { CartContext } from '../common/contexts/AppContext'
import { AddToCart } from '../services/cart-service';

const Button = ({ product }) => {
  const [cartCount, setCartCount] = useContext(CartContext);
  const [Pid,setPid]=useState(0);

  const btnFunc = async () => {
    const response = await AddToCart({
      productDetailId: product,
      quantity: 1,
    });
    console.log("cartttttt",response)
      // console.log(response.data)
    if (response.isSuccess) {
      setCartCount((prev) => prev + 1);
      console.log("Added to cart");
    } else {
      alert(response.message);
    }
  };

  return (
    <div>
      <button
        onClick={btnFunc}
        className="w-full bg-transparent border border-green-700 text-green-700 hover:bg-green-700 hover:text-white text-sm py-2 rounded-lg font-medium transition duration-300"
      >
        Add To Cart
      </button>
    </div>
  );

}
export default Button