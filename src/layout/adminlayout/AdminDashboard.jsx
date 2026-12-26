import React from 'react'

const AdminDashboard = () => {
  return (
    <div>

            <h1 className="text-3xl font-bold mb-6">
                Dashboard
            </h1>

            <div className="grid grid-cols-4 gap-6">

                <div className="bg-white rounded-xl shadow p-5">
                    <h2>Total Products</h2>
                    <p className="text-4xl font-bold mt-2">
                        120
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5">
                    <h2>Total Orders</h2>
                    <p className="text-4xl font-bold mt-2">
                        65
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5">
                    <h2>Customers</h2>
                    <p className="text-4xl font-bold mt-2">
                        540
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow p-5">
                    <h2>Revenue</h2>
                    <p className="text-4xl font-bold mt-2">
                        ₹75,000
                    </p>
                </div>

            </div>

        </div>

  )
}

export default AdminDashboard