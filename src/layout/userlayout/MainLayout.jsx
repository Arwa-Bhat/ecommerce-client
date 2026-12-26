import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router";
import { ToastBar, Toaster } from "react-hot-toast";
import ContextProvider from "../../common/ContextProvider";
import Nav from "./Nav";

const MainLayout = () => {
  return (
    <div class="bg-white">
      <Header />
     
      <div >
     
        <Toaster/>
        <ContextProvider>
          <Outlet />
        </ContextProvider>
      </div>
      <Footer />
    </div>
  );
};

export default MainLayout;
