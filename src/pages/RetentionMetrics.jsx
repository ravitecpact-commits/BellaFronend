import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getDefaultDateRange } from '../lib/utils';
import { API_URL } from '../lib/axios';

const RetentionMetrics = () => {
  const [metrics, setMetrics] = useState(null);
  const [dateRange, setDateRange] = useState({start: "", end: ""});

  useEffect(() => {
    fetchMetrics();
  }, [dateRange]);

  const fetchMetrics = async () => {
    try {
      const response = await fetch(`${API_URL}/retention-metrics?start=${dateRange.start}&end=${dateRange.end}`);
      const data = await response.json();
      setMetrics(data);
    } catch (error) {
      console.error('Error fetching retention metrics:', error);
    }
  };

  if (!metrics) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <h2 className="mb-4 text-2xl font-bold">Retention Metrics</h2>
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
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">New vs. Returning Users</h3>
          <p className="text-xl">New: {metrics.newUsers}</p>
          <p className="text-xl">Returning: {metrics.returningUsers}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">Average Session Interval</h3>
          <p className="text-3xl font-bold">{metrics.averageChatSessionIntervalInMinutes}</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="mb-2 text-lg font-semibold">User Lifespan</h3>
          <p className="text-3xl font-bold">{metrics.averageUserLifeSpanInDays} days</p>
        </div>
      </div>
      <div className="p-4 bg-white rounded shadow">
        <h3 className="mb-4 text-lg font-semibold" title='rate of users who have texted for only given days.'>Retention Rate</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={metrics.retentionRate}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="period" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="rate" fill="#8884d8" name="Retention Rate(%)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RetentionMetrics;

