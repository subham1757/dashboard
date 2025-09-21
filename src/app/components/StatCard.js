'use client';
import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, change, isPositive, bgColor = "bg-white", isDark }) => {
  const getBackgroundColor = () => {
    if (isDark) {
      if (bgColor === "bg-blue-50") return "bg-blue-900";
      if (bgColor === "bg-gray-100") return "bg-gray-700";
      return "bg-gray-800";
    }
    return bgColor;
  };

  return (
    <div className={`${getBackgroundColor()} p-6 rounded-xl shadow-sm overflow-hidden min-w-[130px]`}>
      <h3 className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'} font-medium mb-3`}>{title}</h3>
      <div className="flex items-center justify-between gap-3">
        <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} leading-tight`}>{value}</span>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          <span>{isPositive ? '' : ''}{change}</span>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
