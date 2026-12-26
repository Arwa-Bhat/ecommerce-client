import React, { useContext } from "react";
import { NavLink } from "react-router";
import { ShoppingBag, Search } from "lucide-react";


const StaticNav = () => {


  return (
    <nav className="bg-[#1c474a]  shadow-md  text-white border-b-0">
      <div className="max-w-7xl px-6">
        <div className="flex items-center justify-between h-15">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className=" p-2 rounded-xl">
              <ShoppingBag size={24} className="text-white" />
            </div>

            <div>
              <h2 className="rounded-md  text-sm font-medium text-white">Ecommerce</h2>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center relative w-80">
            <input class="h-10 w-full border-black  rounded-md border  bg-gray-100 text-black  px-3 py-2 text-sm ring-offset-background " id="searchTerm" placeholder="Enter product name and hit enter" type="text" name="searchTerm"></input>
            <Search size={18} className="absolute left-72 text-black " />
          </div>

          {/* Navigation Links */}
          <ul className="flex items-center gap-8">


            <li>
              <NavLink to="/" className="rounded-md  px-2  text-sm font-medium text-white" >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink to="/about" className="rounded-md  px-2  text-sm font-medium text-white" >
                About-Us
              </NavLink>
            </li>

            <li>
              <NavLink to="/login" className="rounded-md  px-2  text-sm font-medium text-white">
                Login
              </NavLink>
            </li>
            <li>
              <NavLink to="/signup" className="rounded-md  px-2  text-sm font-medium text-white" >
                SignUp
              </NavLink>
            </li>

            {/* Cart */}
            <NavLink to="/cart" className="relative">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shopping-cart h-6 w-6 text-white group-hover:text-gray-900 transition-colors" aria-hidden="true"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
              </svg>
            </NavLink>
          </ul>
        </div>
      </div>
    </nav>
  );
};
export default StaticNav;
