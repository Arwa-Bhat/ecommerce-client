import React from 'react'
import { NavLink } from 'react-router';
const menus = [
    {
        name: "Dashboard",
        path: "/admin"
    },
     {
        name: "Products",
        path: "/admin/products"
    },
    {
        name: "Orders",
        path: "/admin/orders"
    },
    {
        name: "Users",
        path: "/admin/users"
    }
];
const SideBar = () => {
  return (
   
  <div className="w-64 bg-slate-900 text-white">

            <div className="text-2xl font-bold p-6 border-b border-slate-700">
                Admin
            </div>

            <nav className="mt-5">

                {
                    menus.map((item) => {

                        // const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                 end={item.path === "/admin"}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-6 py-4 transition
                                    ${isActive
                                        ? "bg-blue-600"
                                        : "hover:bg-slate-800"}`
                                }
                            >
                                {/* <Icon size={20} /> */}
                                {item.name}
                            </NavLink>
                        );

                    })
                }

            </nav>

            <button
                className="flex items-center gap-3 px-6 py-4 mt-10 w-full hover:bg-red-600"
            >
                {/* <LogOut size={20} /> */}
                Logout
            </button>

        </div>


  )
}

export default SideBar