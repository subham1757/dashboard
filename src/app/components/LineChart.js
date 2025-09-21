
'use client';
import React from 'react';

const LineChart = ({ data, className = "", isDark }) => {
  return (
    <div className={`relative ${className}`}>
      {/* Y-axis labels */}
      <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-400 py-2">
        <span>30M</span>
        <span>20M</span>
        <span>10M</span>
        <span>0</span>
      </div>
             
      <div className="ml-8">
        <svg viewBox="0 0 400 150" className="w-full h-full">
          {/* Grid lines - very subtle */}
          <defs>
            <pattern id="grid" width="67" height="37.5" patternUnits="userSpaceOnUse">
              <path d="M 67 0 L 0 0 0 37.5" fill="none" stroke={isDark ? "#374151" : "#f8fafc"} strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
                     
          {/* Previous Week Line (Light Blue) - starts high, dips, then rises */}
          <path
            d="M 0 80 Q 100 70 200 75 Q 300 80 400 70"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="2"
            strokeDasharray="5,5"
          />
                     
          {/* Current Week Line (Dark/Black) - starts low, dips lower, then rises high */}
          <path
            d="M 0 100 Q 100 110 200 95 Q 300 70 400 50"
            fill="none"
            stroke={isDark ? "#ffffff" : "#1f2937"}
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  );
};

export default LineChart;
