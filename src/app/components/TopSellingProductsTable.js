'use client';
import React from 'react';
import { Search } from 'lucide-react';

const TopSellingProductsTable = ({ isDark }) => {
  const products = [
    { name: 'ASOS Ridley High Waist', price: '$79.49', quantity: 82, amount: '$6,518.18' },
    { name: 'Marco Lightweight Shirt', price: '$128.50', quantity: 37, amount: '$4,754.50' },
    { name: 'Half Sleeve Shirt', price: '$39.99', quantity: 64, amount: '$2,559.36' },
    { name: 'Lightweight Jacket', price: '$20.00', quantity: 184, amount: '$3,680.00' },
    { name: 'Marco Shoes', price: '$79.49', quantity: 64, amount: '$1,965.81' }
  ];

  return (
    <div>
      <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Top Selling Products</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
              <th className="text-left text-sm font-medium text-gray-400 pb-4 font-normal">Name</th>
              <th className="text-right text-sm font-medium text-gray-400 pb-4 font-normal">Price</th>
              <th className="text-right text-sm font-medium text-gray-400 pb-4 font-normal">Quantity</th>
              <th className="text-right text-sm font-medium text-gray-400 pb-4 font-normal">Amount</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <tr key={index} className={`border-b ${isDark ? 'border-gray-700' : 'border-gray-50'} last:border-b-0`}>
                <td className={`py-4 text-sm ${isDark ? 'text-white' : 'text-gray-900'} font-medium`}>{product.name}</td>
                <td className={`py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} text-right`}>{product.price}</td>
                <td className={`py-4 text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} text-right`}>{product.quantity}</td>
                <td className={`py-4 text-sm ${isDark ? 'text-white' : 'text-gray-900'} text-right font-medium`}>{product.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TopSellingProductsTable;