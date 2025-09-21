'use client';
import React from 'react';
import { Search, Bell, Grid3X3, Star, Sun, Moon, RotateCcw, Square } from 'lucide-react';

const Header = ({ onNotificationToggle, isDark, onThemeToggle }) => {
  return (
    <div className={`${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-b px-6 py-3`}>
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Grid3X3 className="w-5 h-5 text-gray-400" />
            <Star className="w-5 h-5 text-gray-400" />
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <span>Dashboards</span>
            <span>/</span>
            <span className={`${isDark ? 'text-white' : 'text-gray-900'} font-medium`}>Default</span>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search"
              className={`w-full pl-10 pr-4 py-2 border ${isDark ? 'bg-gray-800 border-gray-600 text-white' : 'bg-white border-gray-200'} rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500`}
            />
            <kbd className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400 bg-gray-100 px-1 rounded">⌘K</kbd>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-3">
          <button 
            className={`p-2 ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'} rounded-lg`}
            onClick={onThemeToggle}
          >
            {isDark ? <Moon className="w-5 h-5 text-gray-400" /> : <Sun className="w-5 h-5 text-gray-400" />}
          </button>
          <button className={`p-2 ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'} rounded-lg`}>
            <RotateCcw className="w-5 h-5 text-gray-400" />
          </button>
          <button 
            className={`p-2 ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'} rounded-lg`}
            onClick={onNotificationToggle}
          >
            <Bell className="w-5 h-5 text-gray-400" />
          </button>
          <button className={`p-2 ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-50'} rounded-lg`}>
            <Square className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
