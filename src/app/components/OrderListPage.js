'use client';
import React, { useState } from 'react';
import { Filter, ArrowUpDown, Search, Calendar, MoreHorizontal } from 'lucide-react';

const OrderListPage = ({ isDark }) => {
  const [selectedOrders, setSelectedOrders] = useState([]);

  const orders = [
    {
      id: '#CM9801',
      user: { name: 'Natali Craig', avatar: '👩‍💻' },
      project: 'Landing Page',
      address: 'Meadow Lane Oakland',
      date: 'Just now',
      status: 'In Progress',
      statusColor: 'bg-blue-100 text-blue-700'
    },
    {
      id: '#CM9802',
      user: { name: 'Kate Morrison', avatar: '👩‍🦰' },
      project: 'CRM Admin pages',
      address: 'Larry San Francisco',
      date: 'A minute ago',
      status: 'Complete',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: '#CM9803',
      user: { name: 'Drew Cano', avatar: '👨‍🦱' },
      project: 'Client Project',
      address: 'Bagwell Avenue Ocala',
      date: '1 hour ago',
      status: 'Pending',
      statusColor: 'bg-cyan-100 text-cyan-700'
    },
    {
      id: '#CM9804',
      user: { name: 'Orlando Diggs', avatar: '👨‍💼' },
      project: 'Admin Dashboard',
      address: 'Washburn Baton Rouge',
      date: 'Yesterday',
      status: 'Approved',
      statusColor: 'bg-yellow-100 text-yellow-700',
      selected: true
    },
    {
      id: '#CM9805',
      user: { name: 'Andi Lane', avatar: '👩‍💼' },
      project: 'App Landing Page',
      address: 'Nest Lane Olivette',
      date: 'Feb 2, 2023',
      status: 'Rejected',
      statusColor: 'bg-gray-100 text-gray-700'
    },
    {
      id: '#CM9801-2',
      user: { name: 'Natali Craig', avatar: '👩‍💻' },
      project: 'Landing Page',
      address: 'Meadow Lane Oakland',
      date: 'Just now',
      status: 'In Progress',
      statusColor: 'bg-blue-100 text-blue-700'
    },
    {
      id: '#CM9802-2',
      user: { name: 'Kate Morrison', avatar: '👩‍🦰' },
      project: 'CRM Admin pages',
      address: 'Larry San Francisco',
      date: 'A minute ago',
      status: 'Complete',
      statusColor: 'bg-green-100 text-green-700'
    },
    {
      id: '#CM9803-2',
      user: { name: 'Drew Cano', avatar: '👨‍🦱' },
      project: 'Client Project',
      address: 'Bagwell Avenue Ocala',
      date: '1 hour ago',
      status: 'Pending',
      statusColor: 'bg-cyan-100 text-cyan-700'
    },
    {
      id: '#CM9804-2',
      user: { name: 'Orlando Diggs', avatar: '👨‍💼' },
      project: 'Admin Dashboard',
      address: 'Washburn Baton Rouge',
      date: 'Yesterday',
      status: 'Approved',
      statusColor: 'bg-yellow-100 text-yellow-700'
    },
    {
      id: '#CM9805-2',
      user: { name: 'Andi Lane', avatar: '👩‍💼' },
      project: 'App Landing Page',
      address: 'Nest Lane Olivette',
      date: 'Feb 2, 2023',
      status: 'Rejected',
      statusColor: 'bg-gray-100 text-gray-700'
    }
  ];

  const handleSelectOrder = (orderId) => {
    setSelectedOrders(prev => 
      prev.includes(orderId) 
        ? prev.filter(id => id !== orderId)
        : [...prev, orderId]
    );
  };

  const handleSelectAll = () => {
    if (selectedOrders.length === orders.length) {
      setSelectedOrders([]);
    } else {
      setSelectedOrders(orders.map(order => order.id));
    }
  };

  return (
    <div className={`flex-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} p-8`}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className={`text-2xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Order List</h1>
          
          {/* Action Bar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <button className={`inline-flex items-center gap-2 px-4 py-2 ${isDark ? 'bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'} border rounded-lg text-sm font-medium transition`}>
                <Filter className="w-4 h-4" />
              </button>
              <button className={`inline-flex items-center gap-2 px-4 py-2 ${isDark ? 'bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700' : 'bg-white border-gray-200 text-gray-700 hover:bg-gray-50'} border rounded-lg text-sm font-medium transition`}>
                <ArrowUpDown className="w-4 h-4" />
              </button>
            </div>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search"
                className={`pl-10 pr-4 py-2 ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${isDark ? 'border-gray-700 bg-gray-900' : 'border-gray-100 bg-gray-50/50'}`}>
                  <th className="text-left p-4">
                    <input
                      type="checkbox"
                      checked={selectedOrders.length === orders.length}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                  </th>
                  <th className="text-left py-4 px-2 text-sm font-medium text-gray-500">Order ID</th>
                  <th className="text-left py-4 px-2 text-sm font-medium text-gray-500">User</th>
                  <th className="text-left py-4 px-2 text-sm font-medium text-gray-500">Project</th>
                  <th className="text-left py-4 px-2 text-sm font-medium text-gray-500">Address</th>
                  <th className="text-left py-4 px-2 text-sm font-medium text-gray-500">Date</th>
                  <th className="text-left py-4 px-2 text-sm font-medium text-gray-500">Status</th>
                  <th className="w-8"></th>
                </tr>
              </thead>
              <tbody className={`divide-y ${isDark ? 'divide-gray-700' : 'divide-gray-100'}`}>
                {orders.map((order, index) => (
                  <tr key={`${order.id}-${index}`} className={`${isDark ? 'hover:bg-gray-700/50' : 'hover:bg-gray-50/50'} transition-colors`}>
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedOrders.includes(order.id) || order.selected}
                        onChange={() => handleSelectOrder(order.id)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </td>
                    <td className="py-4 px-2">
                      <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{order.id}</span>
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-100'} flex items-center justify-center text-sm`}>
                          {order.user.avatar}
                        </div>
                        <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{order.user.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{order.project}</span>
                    </td>
                    <td className="py-4 px-2">
                      <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{order.address}</span>
                    </td>
                    <td className="py-4 px-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{order.date}</span>
                      </div>
                    </td>
                    <td className="py-4 px-2">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                        •  {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-2">
                      <button className={`p-1 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded transition-colors`}>
                        <MoreHorizontal className="w-4 h-4 text-gray-400" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Pagination */}
          <div className={`flex items-center justify-between px-6 py-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-2">
              <button className={`p-2 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded transition-colors disabled:opacity-50`} disabled>
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>‹</span>
              </button>
              {[1, 2, 3, 4, 5].map(page => (
                <button
                  key={page}
                  className={`px-3 py-1 text-sm rounded transition-colors ${
                    page === 1
                      ? 'bg-blue-50 text-blue-600 font-medium'
                      : isDark ? 'text-gray-300 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button className={`p-2 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-100'} rounded transition-colors`}>
                <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>›</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderListPage;
