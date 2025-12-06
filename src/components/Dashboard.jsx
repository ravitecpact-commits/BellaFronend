import React from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import Sidebar from './Sidebar';
import CoreMetrics from '../pages/CoreMetrics';
import EngagementMetrics from '../pages/EngagementMetrics';
import BehavioralMetrics from '../pages/BehavioralMetrics';
import RetentionMetrics from '../pages/RetentionMetrics';
import UsersAnalytics from '../pages/UsersAnalytics';

const Dashboard = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Routes>
          <Route index element={<Navigate to="core" replace />} />
          <Route path="core" element={<CoreMetrics />} />
          <Route path="engagement" element={<EngagementMetrics />} />
          <Route path="behavioral" element={<BehavioralMetrics />} />
          <Route path="retention" element={<RetentionMetrics />} />
          <Route path="users-analytics" element={<UsersAnalytics />} />
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;

