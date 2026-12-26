import React from 'react'
import SideBar from './SideBar'
import AdminHeader from './AdminHeader'
import { Outlet } from 'react-router'
import ContextProvider from '../../common/ContextProvider'
import { Toaster } from 'react-hot-toast'

const AdminLayout = () => {
  return (
   <>
     
    <div className="flex h-screen bg-gray-100">
        
            {/* Sidebar */}
            <SideBar />

               {/* Right Section */}
            <div className="flex flex-col flex-1">

                  <AdminHeader />

                  <main className="flex-1 p-6 overflow-y-auto">
                    <div className="max-w-[1500px] mx-auto px-4 py-4">
                      <ContextProvider>

                     <Toaster position="bottom-right" />
                      <Outlet />

                      </ContextProvider>

                      </div>
                  </main>

            </div>

         

        </div>

        </>
  )
}

export default AdminLayout