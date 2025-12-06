import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div className="h-full text-white bg-gray-800 w-52">
      <div className="p-4">
        <h1 className="text-2xl font-bold">Be-lla Analytics</h1>
      </div>
      <nav className="mt-8">
        <Link to="/dashboard/core" className="block px-4 py-2 hover:bg-gray-700">Core Metrics</Link>
        <Link to="/dashboard/engagement" className="block px-4 py-2 hover:bg-gray-700">Engagement Metrics</Link>
        <Link to="/dashboard/behavioral" className="block px-4 py-2 hover:bg-gray-700">Behavioral Metrics</Link>
        <Link to="/dashboard/retention" className="block px-4 py-2 hover:bg-gray-700">Retention Metrics</Link>
        <Link to="/dashboard/users-analytics" className="block px-4 py-2 hover:bg-gray-700">Users Analytics</Link>
      </nav>
    </div>
  );
};

export default Sidebar;

