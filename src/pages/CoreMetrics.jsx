import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getDefaultDateRange } from '../lib/utils';
import { API_URL } from '../lib/axios';

const CoreMetrics = () => {
  const [metrics, setMetrics] = useState(null);
  const [dateRange, setDateRange] = useState({start: "", end: ""});

  useEffect(() => {
    fetchMetrics();
  }, [dateRange]);

  const fetchMetrics = async () => {
    try {
      const response = await fetch(`${API_URL}/core-metrics?start=${dateRange.start}&end=${dateRange.end}`);
      const data = await response.json();
      setMetrics(data);
    } catch (error) {
      console.error('Error fetching core metrics:', error);
    }
  };

  if (!metrics) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-2xl font-bold">Core Metrics</h2>
      <div className="mb-4">
        <input
          type="date"
          value={dateRange.start}
          onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
          className="p-2 mr-2 border rounded"
        />
        <input
          type="date"
          value={dateRange.end}
          onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
          className="p-2 border rounded"
        />
      </div>
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Total Unique Users</h3>
          <p className="text-3xl font-bold">{metrics.totalUniqueUsers}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold" title="Number of users that have sent at least one message in last 48 hours.">Total Active Users</h3>
          <p className="text-3xl font-bold">{metrics.totalActiveUsers}</p>
        </div>
        <div className="p-4 bg-white rounded shadow" title='Number of chat sessions. Sessions are unique times users have interacted with the chatbot that had difference in first chat of a session to last chat of previous session more 30 mins.'>
          <h3 className="mb-2 text-lg font-semibold">Total Chat Sessions</h3>
          <p className="text-3xl font-bold">{metrics.totalSessions}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Peak Usage Time</h3>
          <p className="text">Daily: {metrics.peakUsageTime.daily}</p>
          <p className="text">Weekly: {metrics.peakUsageTime.weekly}</p>
        </div>
      </div>
      <div className="p-4 bg-white rounded shadow mb-7">
        <h3 className="mb-4 text-lg font-semibold">Daily Active Users</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={metrics.dailyActiveUsers}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="users" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className='grid grid-cols-3 gap-3'>
        <div className='p-4 bg-white rounded shadow '>
          <h3 className="mb-4 text-lg font-semibold">Average Number of Chats on Daily Basis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics.peakUsageDayData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" name={"Message Count"} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className='col-span-2 p-4 bg-white rounded shadow' >
          <h3 className="mb-4 text-lg font-semibold">Average Number of Chats on Daily Basis</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={metrics.peakUsageTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="hour" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#8884d8" name={"Message Count"} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default CoreMetrics;

