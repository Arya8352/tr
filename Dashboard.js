import React from 'react';

const Dashboard = ({ onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-slate-800 text-white p-5">
        <h1 className="text-xl font-bold mb-10">Store Admin</h1>
        <ul>
          <li className="mb-4 hover:text-blue-400 cursor-pointer text-white">Orders</li>
          <li className="mb-4 hover:text-blue-400 cursor-pointer text-white">Products</li>
          <li 
            className="mb-4 hover:text-red-400 cursor-pointer text-red-500 font-bold" 
            onClick={onLogout}
          >
            Logout
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-10">
        <h2 className="text-3xl font-semibold mb-6">Dashboard Overview</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="p-6 bg-white shadow rounded border-t-4 border-blue-500">
            <h3 className="text-gray-500 text-sm">Total Sales</h3>
            <p className="text-2xl font-bold">$12,450</p>
          </div>
          <div className="p-6 bg-white shadow rounded border-t-4 border-green-500">
            <h3 className="text-gray-500 text-sm">Active Orders</h3>
            <p className="text-2xl font-bold">24</p>
          </div>
          <div className="p-6 bg-white shadow rounded border-t-4 border-purple-500">
            <h3 className="text-gray-500 text-sm">New Customers</h3>
            <p className="text-2xl font-bold">12</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard; // <--- THIS WAS THE MISSING PIECE!