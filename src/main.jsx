import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
// import Checkout from './Checkout.jsx'
import MainLayout from "./layout/userlayout/MainLayout.jsx";
import router from "./layout/app-router.js";
import { RouterProvider } from "react-router";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
