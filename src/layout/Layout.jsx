import React from 'react';
import { Outlet } from 'react-router-dom';
import ProfileCard from '../components/ProfileCard';
import Navbar from '../components/Navbar';
import Navtitle from '../components/Navtitle';

function Layout() {
  return (
    <div className="flex flex-col lg:flex-row gap-4 p-4 lg:p-10 lg:h-screen box-border overflow-hidden">
      
      {/* Left Sidebar - Scrollable Profile Section */}
      <div className="bg-theme border rounded-2xl flex flex-col lg:w-1/4 w-full lg:max-h-full overflow-hidden">
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
          <div className="p-6">
            <ProfileCard />
          </div>
        </div>
      </div>

      {/* Main Content Area - Scrollable Content */}
      <div className="bg-theme flex-1 border rounded-2xl flex flex-col overflow-hidden w-full lg:max-h-full">
        <div className="flex flex-col sm:flex-row justify-between sticky top-0 bg-theme z-10 p-4">
          <Navtitle />
          <Navbar />
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
