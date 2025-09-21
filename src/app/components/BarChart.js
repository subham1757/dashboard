'use client';
import React from 'react';

const BarChart = ({ className = "", isDark }) => {
  const barData = [
    { month: 'Jan', actual: 18, projection: 22 },
    { month: 'Feb', actual: 20, projection: 25 },
    { month: 'Mar', actual: 19, projection: 22 },
    { month: 'Apr', actual: 22, projection: 28 },
    { month: 'May', actual: 15, projection: 18 },
    { month: 'Jun', actual: 20, projection: 24 }
  ];

  const chartHeight = 140; // px
  const maxValue = Math.max(...barData.map(d => d.projection));

  return (
    <div className={`${className} flex flex-col ${isDark ? 'bg-gray-800' : 'bg-white'}`}>
      {/* Chart container */}
      <div className="relative w-full" style={{ height: chartHeight }}>
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-300 py-2">
          <span>30M</span>
          <span>20M</span>
          <span>10M</span>
          <span>0</span>
        </div>

        {/* Bars */}
        <div className="ml-8 h-full flex items-end justify-center px-2">
          <div className="flex justify-center space-x-5 w-full h-full">
            {barData.map((bar, index) => {
              const projectionHeight = (bar.projection / maxValue) * chartHeight;
              const actualHeight = (bar.actual / maxValue) * chartHeight;
              const extraHeight = projectionHeight - actualHeight;

              return (
                <div
                  key={index}
                  className="flex flex-col justify-end h-full flex-1 max-w-[32px]"
                >
                  {/* Projection (lighter top) */}
                  <div
                    className="bg-[#E6F0FA] w-6"
                    style={{ height: `${extraHeight}px` }}
                  />
                  {/* Actual (slightly darker bottom) */}
                  <div
                    className="bg-[#BFD8F5] w-6"
                    style={{ height: `${actualHeight}px` }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Month labels */}
      <div className="flex justify-center space-x-3 ml-8 px-2 mt-3">
        {barData.map((bar, index) => (
          <div key={index} className="flex-1 max-w-[40px] text-center">
            <span className="text-xs text-gray-400">{bar.month}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BarChart;
