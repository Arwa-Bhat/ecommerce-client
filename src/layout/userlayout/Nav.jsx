import React from 'react'
import { NavLink } from 'react-router'

const Nav = () => {
  return (
   <>
   <div>
    <ul>
      <li>
      <NavLink to="/" class="a1" style="">Home</NavLink>
      </li>
        <li>
      <NavLink to="/about">About</NavLink>
      </li>
        <li>
      <NavLink to="about">Product</NavLink>
      </li>
    </ul>
   </div>
   </>
  )
}

export default Nav