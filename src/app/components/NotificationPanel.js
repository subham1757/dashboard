'use client';
import React from 'react';
import { Bell } from 'lucide-react';

const NotificationPanel = ({ isDark }) => {
  const notifications = [
    {
      type: 'bug',
      title: 'You have a bug that needs...',
      time: 'Just now',
      avatar: '🛠'
    },
    {
      type: 'user',
      title: 'New user registered',
      time: '59 minutes ago',
      avatar: '👤'
    },
    {
      type: 'bug',
      title: 'You have a bug that needs...',
      time: '12 hours ago',
      avatar: '🛠'
    },
    {
      type: 'subscription',
      title: 'Andi Lane subscribed to you',
      time: 'Today, 11:59 AM',
      avatar: '📡'
    }
  ];

  const activities = [
    { avatar: '👨‍💻', title: 'You have a bug that needs...', time: 'Just now' },
    { avatar: '🚀', title: 'Released a new version', time: '59 minutes ago' },
    { avatar: '🛠', title: 'Submitted a bug', time: '12 hours ago' },
    { avatar: '👨‍💻', title: 'Modified A data in Page X', time: 'Today, 11:59 AM' },
    { avatar: '👨‍💻', title: 'Deleted a page in Project X', time: 'Feb 2, 2023' }
  ];

  const contacts = [
    { name: 'Natali Craig', avatar: '👩‍💼' },
    { name: 'Drew Cano', avatar: '🔴' },
    { name: 'Orlando Diggs', avatar: '👨‍💻' },
    { name: 'Andi Lane', avatar: '👨‍💻' },
    { name: 'Kate Morrison', avatar: '👩‍💻' },
    { name: 'Koray Okumus', avatar: '👨‍💻' }
  ];

  return (
    <div className={`w-80 ${isDark ? 'bg-gray-900 border-gray-700' : 'bg-white border-gray-200'} border-l h-screen`}>
      <div className="p-4">
        <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Notifications</h2>
        
        <div className="space-y-3 mb-6">
          {notifications.map((notification, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-8 h-8 ${isDark ? 'bg-gray-700' : 'bg-blue-100'} rounded-full flex items-center justify-center text-sm`}>
                {notification.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'} truncate`}>{notification.title}</p>
                <p className="text-xs text-gray-500">{notification.time}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-3`}>Activities</h3>
        <div className="space-y-3 mb-6">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className={`w-8 h-8 ${isDark ? 'bg-gray-700' : 'bg-gray-100'} rounded-full flex items-center justify-center text-sm`}>
                {activity.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'} truncate`}>{activity.title}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>

        <h3 className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-3`}>Contacts</h3>
        <div className="space-y-3">
          {contacts.map((contact, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className={`w-8 h-8 ${isDark ? 'bg-gray-700' : 'bg-gray-100'} rounded-full flex items-center justify-center text-sm`}>
                {contact.avatar}
              </div>
              <span className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>{contact.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotificationPanel;
