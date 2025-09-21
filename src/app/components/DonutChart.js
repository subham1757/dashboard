'use client';
import React from 'react';

const DonutChart = ({ isDark }) => {
  const data = [
    { label: 'Direct', value: 300.56, color: isDark ? '#ffffff' : '#000000', percentage: 38.6 },
    { label: 'Affiliate', value: 135.18, color: '#10b981', percentage: 17.3 },
    { label: 'Sponsored', value: 154.02, color: '#6366f1', percentage: 19.8 },
    { label: 'E-mail', value: 48.96, color: '#06b6d4', percentage: 6.3 }
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = -90;

  return (
    <div className="flex flex-col items-center">
      <h3 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-6`}>Total Sales</h3>
      
      <div className="relative mb-6">
        <svg width="200" height="200" viewBox="0 0 200 200" className="transform -rotate-90">
          <circle
            cx="100"
            cy="100"
            r="70"
            fill="none"
            stroke={isDark ? "#374151" : "#f1f5f9"}
            strokeWidth="20"
          />
          
          {data.map((item, index) => {
            const circumference = 2 * Math.PI * 70;
            const strokeDasharray = (item.percentage / 100) * circumference;
            const strokeDashoffset = -currentAngle * (circumference / 360);
            currentAngle += (item.percentage / 100) * 360;
            
            return (
              <circle
                key={index}
                cx="100"
                cy="100"
                r="70"
                fill="none"
                stroke={item.color}
                strokeWidth="20"
                strokeDasharray={`${strokeDasharray} ${circumference}`}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>38.6%</span>
        </div>
      </div>

      <div className="w-full space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between items-center">
            <div className="flex items-center">
              <div 
                className="w-3 h-3 rounded-full mr-3" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>{item.label}</span>
            </div>
            <span className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
              ${item.value.toFixed(2)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};


export default DonutChart;
