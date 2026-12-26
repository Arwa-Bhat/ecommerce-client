import { createBrowserRouter } from "react-router";
import MainLayout from "./userlayout/MainLayout";
import Home from "../users/Home";
import About from "../users/About";
import AdminLayout from "./adminlayout/AdminLayout";
import PageNotFound from "../../PageNotFound";
import Login from "../users/Login";
import Signup from "../users/Signup";
import Products from "../users/Products";
import ProductDetails from "../users/ProductDetails";
import Cart from "../users/Cart";
import Wishlist from "../users/Wishlist";
import SubCategory from "../users/Subcategory";
import AdminUsers from "../admin/AdminUsers";
import AddCategory from "../admin/AddCategory";
import UpdateCategory from "../admin/UpdateCategory";
import AdminProducts from "../admin/AdminProducts";
import AdminOrders from "../admin/AdminOrders";
import AdminDashboard from "./adminlayout/AdminDashboard";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: "about", Component: About },
      { path: "login", Component: Login },
      { path: "signup", Component: Signup },
      { path: "cart", Component: Cart },
      { path: "wishlist", Component: Wishlist },
      { path: "subcategory/:catId", Component: SubCategory },
      { path: "products/:subcatId", Component: Products },
      { path: "products/details/:pDId", Component: ProductDetails },
      { path: "cart", Component: Cart },
    ],
  },
  {
      path: "/admin",
      Component:AdminLayout,
      children: [
        {index: true, Component: AdminDashboard },
        {path:"users",Component:AdminUsers},
        // {path:"categories",Component:AdminCategories},
        {path:"categories/add",Component:AddCategory},
        {path:"categories/update",Component:UpdateCategory},
        {path:"products",Component:AdminProducts},
        {path:"orders",Component:AdminOrders},
      ],
  },

  {
    path: "*",
    Component: PageNotFound,
  },
]);
export default router;
