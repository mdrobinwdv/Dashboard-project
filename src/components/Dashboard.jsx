import React from "react";
import {
  FaDollarSign,
  FaUsers,
  FaShoppingCart,
  FaBoxOpen,
} from "react-icons/fa";

function Dashboard() {
  return (
     <div className="w-full h-full p-6 bg-gray-100">
          <h1 className="text-5xl font-bold mb-6">Dashboard</h1>
          <div className="w-full h-[150px] grid grid-cols-4 gap-6 mb-6">
               <div className="bg-white p-5 rounded-2xl shadow flex items-center justify-between">
                    <div className=" w-full h-[100px] flex flex-col items-start justify-between">
                         <p className="text-gray-600 text-2xl font-bold">Revenue</p>
                         <h2 className="text-2xl font-bold">$12,500</h2>
                    </div>
                    <div className="w-full h-[100px] flex justify-end items-end">
                         <FaDollarSign className="text-3xl text-green-500" />
                    </div>
               </div>
               <div className="bg-white p-5 rounded-2xl shadow flex items-center justify-between">
                    <div className=" w-full h-[100px] flex flex-col items-start justify-between">
                         <p className="text-gray-600 text-2xl font-bold">Users</p>
                         <h2 className="text-2xl font-bold">1,240</h2>
                    </div>
                    <div className="w-full h-[100px] flex justify-end items-end">
                         <FaUsers className="text-3xl text-blue-500" />
                    </div>
               </div>
               <div className="bg-white p-5 rounded-2xl shadow flex items-center justify-between">
                    <div className=" w-full h-[100px] flex flex-col items-start justify-between">
                         <p className="text-gray-600 text-2xl font-bold">Orders</p>
                         <h2 className="text-2xl font-bold">320</h2>
                    </div>
                    <div className="w-full h-[100px] flex justify-end items-end">
                         <FaShoppingCart className="text-3xl text-purple-500" />
                    </div>
               </div>
               <div className="bg-white p-5 rounded-2xl shadow flex items-center justify-between">
                    <div className=" w-full h-[100px] flex flex-col items-start justify-between">
                         <p className="text-gray-600 text-2xl font-bold">Products</p>
                         <h2 className="text-2xl font-bold">85</h2>
                    </div>
                    <div className="w-full h-[100px] flex justify-end items-end">
                         <FaBoxOpen className="text-3xl text-orange-500" />
                    </div>
               </div>

          </div>
          <div className="  grid grid-cols-3 gap-6">
               <div className=" col-span-2 bg-white p-6 rounded-2xl shadow">
                    <h2 className="text-4xl font-semibold mb-4">Sales Overview</h2>
                    <div className="h-[250px] flex items-center justify-center text-gray-400 text-3xl">
                         Chart Coming Soon 📊
                    </div>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow">
                    <h2 className="text-4xl font-semibold mb-4">Recent Activity</h2>
                    <ul className="space-y-3 text-2xl text-gray-600">
                         <li>🛒 New order placed</li>
                         <li>👤 New user registered</li>
                         <li>💰 Payment received</li>
                         <li>📦 Product added</li>
                    </ul>
               </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow mt-6">
               <h2 className="text-xl font-semibold mb-4">Last Orders</h2>
               <table className="w-full text-left text-sm">
                    <thead>
                         <tr className="text-gray-500 border-b">
                              <th className="py-2">Order ID</th>
                              <th>User</th>
                              <th>Status</th>
                              <th>Amount</th>
                         </tr>
                    </thead>
                    <tbody>
                         <tr className="border-b hover:bg-gray-50">
                              <td className="py-2">#1234</td>
                              <td>Robin</td>
                              <td className="text-green-500">Paid</td>
                              <td>$120</td>
                         </tr>
                         <tr className="border-b hover:bg-gray-50">
                              <td className="py-2">#1235</td>
                              <td>Tohin</td>
                              <td className="text-yellow-500">Pending</td>
                              <td>$80</td>
                         </tr>
                         <tr className="border-b hover:bg-gray-50">
                              <td className="py-2">#1236</td>
                              <td>Rubel</td>
                              <td className="text-red-500">Failed</td>
                              <td>$45</td>
                         </tr>
                    </tbody>
               </table>
          </div>
    </div>
  );
}

export default Dashboard;