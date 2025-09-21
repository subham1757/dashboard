'use client';
import React from 'react';
import { Home, Folder, LayoutDashboard, ShoppingCart, BookOpen, Users, UserCircle, FileText, Briefcase, Globe, Bookmark, Clock, Star } from 'lucide-react';
import { User } from 'lucide-react';

const Sidebar = ({ activeSection, onSectionChange, isDark }) => {
  // Map Figma icons to lucide-react where possible
  const menuItems = {
    main: [
      { name: 'Overview', icon: Home },
      { name: 'Projects', icon: Folder }
    ],
    dashboards: [
      { name: 'Default', icon: LayoutDashboard },
      { name: 'eCommerce', icon: ShoppingCart, active: true },
      { name: 'Projects', icon: Folder },
      { name: 'Online Courses', icon: BookOpen }
    ],
    pages: [
      { name: 'User Profile', icon: UserCircle },
      { name: 'Overview', icon: LayoutDashboard },
      { name: 'Projects', icon: Folder },
      { name: 'Campaigns', icon: Bookmark },
      { name: 'Documents', icon: FileText },
      { name: 'Followers', icon: Users },
      { name: 'Account', icon: User },
      { name: 'Corporate', icon: Briefcase },
      { name: 'Blog', icon: Globe },
      { name: 'Social', icon: Users }
    ]
  };

  return (
    <div className={`w-56 ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-r h-screen overflow-y-auto custom-scrollbar flex flex-col`}>
      {/* Logo */}
      <div className="p-6">
        <div className="flex items-center space-x-3">
          <div className={`w-9 h-9 ${isDark ? 'bg-white' : 'bg-gray-900'} rounded-lg flex items-center justify-center`}>
            <span className={`${isDark ? 'text-gray-900' : 'text-white'} font-bold text-lg`}>B</span>
          </div>
          <span className={`font-semibold text-lg tracking-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>ByeWind</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-6 flex flex-col gap-6">
        {/* Favorites & Recently */}
        <div className="flex space-x-4 text-sm text-gray-500 font-medium mb-2">
          <button className={`flex items-center gap-1 ${isDark ? 'hover:text-gray-300' : 'hover:text-gray-900'}`}>
            <Star className="w-4 h-4" /> Favorites
          </button>
          <button className={`flex items-center gap-1 ${isDark ? 'hover:text-gray-300' : 'hover:text-gray-900'}`}>
            <Clock className="w-4 h-4" /> Recently
          </button>
        </div>

        {/* Main Menu Items */}
        <div className="space-y-1">
          {menuItems.main.map((item, index) => (
            <button 
              key={index} 
              className={`flex items-center gap-2 px-4 py-2 rounded-lg w-full text-left ${
                activeSection === item.name 
                  ? isDark ? 'bg-gray-800 text-white font-semibold' : 'bg-gray-100 text-gray-900 font-semibold'
                  : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'
              }`}
              onClick={() => onSectionChange(item.name)}
            >
              {item.icon && <item.icon className="w-4 h-4" />}
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        {/* Dashboards Section */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Dashboards</h3>
          <div className="space-y-1">
            {menuItems.dashboards.map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-3 text-left px-3 py-2 text-sm rounded-lg font-medium transition ${
                  activeSection === item.name
                    ? isDark ? 'bg-white text-gray-900 shadow-sm' : 'bg-gray-900 text-white shadow-sm'
                    : isDark ? 'text-gray-300 hover:bg-gray-800 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => onSectionChange(item.name)}
              >
                {item.icon && <item.icon className={`w-5 h-5 ${
                  activeSection === item.name 
                    ? isDark ? 'text-gray-900' : 'text-white'
                    : 'text-gray-400'
                }`} />}
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Pages Section */}
        <div>
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Pages</h3>
          <div className="space-y-1">
            {menuItems.pages.map((item, index) => (
              <button
                key={index}
                className={`w-full flex items-center gap-3 text-left px-3 py-2 text-sm rounded-lg font-medium transition ${
                  isDark ? 'text-gray-300 hover:bg-gray-800 hover:text-white' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
                onClick={() => onSectionChange(item.name)}
              >
                {item.icon && <item.icon className="w-5 h-5 text-gray-400" />}
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
