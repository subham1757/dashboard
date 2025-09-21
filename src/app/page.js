'use client';
import React, { useState } from 'react';
import LineChart from './components/LineChart';
import BarChart from './components/BarChart';
import DonutChart from './components/DonutChart';
import StatCard from './components/StatCard';
import TopSellingProductsTable from './components/TopSellingProductsTable';
import NotificationPanel from './components/NotificationPanel';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import OrderListPage from './components/OrderListPage';

const App = () => {
  const [activeSection, setActiveSection] = useState('eCommerce');
  const [showNotifications, setShowNotifications] = useState(true);
  const [isDark, setIsDark] = useState(false);

  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  // Determine layout classes based on notification panel state
  const getLayoutClasses = () => {
    if (showNotifications) {
      return {
        headerClass: "fixed left-56 right-64 top-0 z-30",
        contentClass: "flex-1 flex flex-col items-center overflow-y-auto pt-[68px] pr-64"
      };
    } else {
      return {
        headerClass: "fixed left-56 right-0 top-0 z-30",
        contentClass: "flex-1 flex flex-col items-center overflow-y-auto pt-[68px]"
      };
    }
  };

  const { headerClass, contentClass } = getLayoutClasses();

  return (
    <div className={`flex h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} isDark={isDark} />

      {/* Main + Notification Layout */}
      <div className="flex flex-1 h-screen relative">
        {/* Header always visible, responsive width based on notification panel */}
        <div className={`${headerClass} ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b flex justify-center`}>
          <div className="max-w-5xl w-full">
            <Header
              onNotificationToggle={toggleNotifications}
              isDark={isDark}
              onThemeToggle={toggleTheme}
            />
          </div>
        </div>

        {/* Main Content Area, responsive padding based on notification panel */}
        <div className={contentClass}>
          {/* Dashboard Content centered below header */}
          {activeSection === 'Default' ? (
            <OrderListPage isDark={isDark} />
          ) : (
            <div className="w-full max-w-5xl mx-auto px-4 py-8">
              <h1 className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-6 text-left`}>eCommerce</h1>

              {/* First Row: StatCards + BarChart */}
              <div className="flex flex-col lg:flex-row gap-6 mb-6">
                {/* 2x2 StatCards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                  <StatCard title="Customers" value="3,781" change="+11.01%" isPositive={true} bgColor="bg-blue-50" isDark={isDark} />
                  <StatCard title="Orders" value="1,219" change="-0.03%" isPositive={false} isDark={isDark} />
                  <StatCard title="Revenue" value="$695" change="+15.03%" isPositive={true} isDark={isDark} />
                  <StatCard title="Growth" value="30.1%" change="+6.08%" isPositive={true} bgColor="bg-gray-100" isDark={isDark} />
                </div>
                {/* BarChart beside cards */}
                <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border shadow-sm p-2 pr-1 w-full lg:w-[300px] flex-shrink-0 flex flex-col justify-between`}>
                  <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Projections vs Actuals</h3>
                  <BarChart isDark={isDark} />
                </div>
              </div>

              {/* Second Row: Revenue + Revenue by Location */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                {/* Revenue Chart - much wider */}
                <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border shadow-sm p-6 flex-[4] min-w-[500px]`}>
                  <div className="flex justify-between items-center mb-4">
                    <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mr-4`}>Revenue</h3>
                    <div className="flex items-center space-x-6 text-xs">
                      <div className="flex items-center">
                        <div className={`w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-900'} rounded-full mr-2`}></div>
                        <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Current Week</span>
                        <span className={`font-semibold ml-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>$58,211</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                        <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Previous Week</span>
                        <span className={`font-semibold ml-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>$68,768</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-48">
                    <LineChart isDark={isDark} />
                  </div>
                  <div className="flex justify-center space-x-12 text-xs text-gray-400 mt-2 ml-8">
                    <span>Jan</span>
                    <span>Feb</span>
                    <span>Mar</span>
                    <span>Apr</span>
                    <span>May</span>
                    <span>Jun</span>
                  </div>
                </div>

                {/* Revenue by Location - very narrow */}
                <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border shadow-sm p-6 w-full lg:w-52 flex-shrink-0 ml-35`}>
                  <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Revenue by Location</h3>
                  <div className="flex flex-col items-center">
                    {/* World Map Visualization */}
                    <div className="w-full flex justify-center mb-4">
                      <div
                        className={`relative ${isDark ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 h-40 w-56`}
                        style={{
                          backgroundImage: "url('/worldmap.svg')",
                          backgroundSize: 'cover',
                          backgroundPosition: 'center'
                        }}
                      >
                        {/* Simplified world map representation */}
                        <div className="absolute inset-4">
                          {/* Dots representing locations */}
                          <div className={`absolute top-6 left-16 w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full`}></div>
                          <div className={`absolute top-8 right-20 w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full`}></div>
                          <div className={`absolute bottom-8 right-12 w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full`}></div>
                          <div className={`absolute bottom-6 left-1/3 w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full`}></div>
                          {/* Connecting lines */}
                          <svg className="absolute inset-0 w-full h-full">
                            <path d="M 64 24 Q 120 30 160 32" stroke={isDark ? "#6b7280" : "#e5e7eb"} strokeWidth="1" fill="none" strokeDasharray="2,2" />
                            <path d="M 160 32 Q 180 60 188 96" stroke={isDark ? "#6b7280" : "#e5e7eb"} strokeWidth="1" fill="none" strokeDasharray="2,2" />
                            <path d="M 188 96 Q 140 100 96 88" stroke={isDark ? "#6b7280" : "#e5e7eb"} strokeWidth="1" fill="none" strokeDasharray="2,2" />
                          </svg>
                        </div>
                      </div>
                    </div>
                    {/* Location Data */}
                    <div className="w-full max-w-xs space-y-3">
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full mr-2`}></div>
                          <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>New York</span>
                        </div>
                        <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>72K</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full mr-2`}></div>
                          <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>San Francisco</span>
                        </div>
                        <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>39K</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full mr-2`}></div>
                          <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Sydney</span>
                        </div>
                        <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>25K</span>
                      </div>
                      <div className="flex justify-between items-center text-xs">
                        <div className="flex items-center">
                          <div className={`w-2 h-2 ${isDark ? 'bg-white' : 'bg-gray-800'} rounded-full mr-2`}></div>
                          <span className={`${isDark ? 'text-gray-300' : 'text-gray-600'}`}>Singapore</span>
                        </div>
                        <span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>61K</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Third Row: Top Selling Products + Total Sales */}
              <div className={`p-4 pl-1 ${isDark ? 'bg-gray-900' : 'bg-gray-50'} min-h-screen`}>
                <div className="max-w-7xl mx-auto">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Top Selling Products Table */}
                    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl shadow-sm border p-8 lg:col-span-2`}>
                      <TopSellingProductsTable isDark={isDark} />
                    </div>

                    {/* Total Sales Donut Chart */}
                    <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl shadow-sm border p-8 min-w-60 mr-20`}>
                      <DonutChart isDark={isDark} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Notifications Panel - conditionally rendered, fixed to top right */}
        {showNotifications && (
          <div
            className={`w-64 h-screen overflow-y-auto custom-scrollbar ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'
              } border-l fixed right-0 top-0 z-40 shadow-lg`}
          >
            <NotificationPanel isDark={isDark} />
          </div>
        )}

      </div>
    </div>
  );
}

export default App;